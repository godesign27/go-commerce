import { Field, Thumb } from '@/components/listly/bits'
import { PostedSheet, type Posted } from '@/components/listly/posted-sheet'
import { Screen, Title } from '@/components/listly/screen'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Icon } from '@/components/ui/icon'
import { Input } from '@/components/ui/input'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Text } from '@/components/ui/text'
import { cn } from '@/lib/utils'
import { draftFor, type DraftField } from '@/src/ai'
import { acknowledgeDisclosure, saveItem } from '@/src/backend'
import { SAFARI_STEPS } from '@/components/listly/safari-steps'
import { DEPOP_PENDING, fillOnMarketplace, postToEbay, POSTING, previewEbay, wholeListing, type EbayPreview } from '@/src/marketplaces'
import { savePhotos } from '@/src/photos'
import { DISCLOSURES } from '@/supabase/functions/_shared/disclosures'
import { checkDraft } from '@/supabase/functions/_shared/listing-safeguards'
import { channelStatus, STATUS_LABEL } from '@/supabase/functions/_shared/listing-status'
import { MARKETS, type Item, type MarketId } from '@/src/model'
import { useStore } from '@/src/store'
import { announce, success, tap, warn } from '@/src/ui/feedback'
import * as Clipboard from 'expo-clipboard'
import * as Linking from 'expo-linking'
import { router } from 'expo-router'
import { CircleAlert, CircleCheck, Compass, Copy, ExternalLink, ImageDown, Info, Lock, Send } from 'lucide-react-native'
import { useEffect, useState } from 'react'
import { ActivityIndicator, Alert as NativeAlert, Pressable, ScrollView, View } from 'react-native'
import Animated, { FadeIn } from 'react-native-reanimated'

/** Session memory: the extension disclosure was shown in this run (it's also recorded on the server). */
const extensionToldThisRun = new Set<string>()

function Row({ label, value }: { label: string; value: string }) {
  return (
    <View className="flex-row gap-3">
      <Text className="text-muted-foreground w-28 text-sm">{label}</Text>
      <Text className="flex-1 text-sm" numberOfLines={3}>
        {value}
      </Text>
    </View>
  )
}

function ErrorLine({ error }: { error?: string }) {
  if (!error) return null
  return (
    <View className="flex-row items-start gap-2" accessibilityRole="alert">
      <Icon as={CircleAlert} size={16} className="text-destructive mt-0.5" />
      <Text className="text-destructive flex-1 text-sm font-medium">{error}</Text>
    </View>
  )
}

/**
 * How this item gets onto the selected marketplace, as the registry allows in this build
 * (docs/compliance/MARKETPLACE_INTEGRATION_ARCHITECTURE.md): publish through eBay's API after a review,
 * fill the sell page with the Safari extension (development builds only), or copy it and post it yourself.
 */
function PostPanel({ item, mkt, fields, blocked, onCopiedAll, onOpened, onPosted }: { item: Item; mkt: MarketId; fields: DraftField[]; blocked: boolean; onCopiedAll: () => void; onOpened: () => void; onPosted: (p: Posted) => void }) {
  const { s, updateItem } = useStore()
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string>()
  const [askZip, setAskZip] = useState(false)
  const [zip, setZip] = useState('')
  const [preview, setPreview] = useState<EbayPreview | null>(null)
  const [saving, setSaving] = useState(false)
  const m = MARKETS.find((x) => x.id === mkt)!
  const title = fields.find((f) => f.key === 'title')?.value ?? ''
  const description = fields.find((f) => f.key === 'description')?.value ?? ''
  const mode = POSTING[mkt].mode
  const ebayOn = mkt === 'ebay' && mode === 'api' && s.ebay?.status === 'connected'

  // eBay: read the account and the business policies the listing will use, before the seller publishes.
  useEffect(() => {
    if (!ebayOn || item.external?.ebay) return
    let live = true
    previewEbay(item.id).then((r) => live && r.ok && setPreview(r))
    return () => {
      live = false
    }
  }, [ebayOn, item.id, item.external?.ebay])

  const copyAll = async () => {
    await Clipboard.setStringAsync(wholeListing(fields, item.price))
    tap()
    onCopiedAll()
    announce(`Listing copied for ${m.name}.`)
  }
  const copyDetails = async () => {
    const f = item.facts
    const details = [f.brand && `Brand: ${f.brand}`, f.dept && `Department: ${f.dept}`, f.size && `Size: ${f.size}`, f.cond && `Condition: ${f.cond}`, f.meas && `Measurements: ${f.meas}`, f.noFlaws ? 'Flaws: none noted' : f.flaws && `Flaws: ${f.flaws}`]
      .filter(Boolean)
      .join('\n')
    await Clipboard.setStringAsync(details)
    tap()
    announce('Item details copied.')
  }
  const open = () => {
    onOpened()
    Linking.openURL(POSTING[mkt].sellUrl)
  }
  const save = async () => {
    setSaving(true)
    setError(undefined)
    const r = await savePhotos(item)
    setSaving(false)
    if (r.ok) {
      success()
      announce(`${r.saved} ${r.saved === 1 ? 'photo' : 'photos'} saved to your photos.`)
    } else {
      warn()
      setError(r.error)
    }
  }
  const tools = (
    <View className="flex-row flex-wrap gap-2">
      <Button variant="secondary" size="sm" onPress={copyAll}>
        <Icon as={Copy} size={16} />
        <Text>Copy listing</Text>
      </Button>
      <Button variant="secondary" size="sm" onPress={copyDetails}>
        <Icon as={Copy} size={16} />
        <Text>Copy item details</Text>
      </Button>
      <Button variant="secondary" size="sm" disabled={saving || !item.photos.length} onPress={save}>
        {saving ? <ActivityIndicator /> : <Icon as={ImageDown} size={16} />}
        <Text>Save photos</Text>
      </Button>
    </View>
  )

  // ---------- eBay: official API ----------
  if (mkt === 'ebay' && mode === 'api') {
    const posted = item.external?.ebay
    if (posted)
      return (
        <View className="bg-success-soft gap-3 rounded-xl p-4" accessibilityRole="summary">
          <View className="flex-row items-center gap-2">
            <Icon as={CircleCheck} size={20} className="text-success" />
            <Text className="text-success flex-1 text-base font-semibold">
              {STATUS_LABEL.api_verified.replace('the marketplace', 'eBay')}
              {posted.environment === 'sandbox' ? ' · test site' : ''}
            </Text>
          </View>
          <Button variant="outline" size="sm" className="self-start" onPress={() => Linking.openURL(posted.url)}>
            <Icon as={ExternalLink} size={16} />
            <Text>View on eBay</Text>
          </Button>
        </View>
      )
    if (!ebayOn)
      return (
        <Card className="gap-3 px-4 py-4">
          <Text className="text-base font-semibold">Publish to eBay from Listly</Text>
          <Text className="text-muted-foreground text-sm">Connect your eBay account once. You sign in on eBay's own page, and Listly never sees your password. Or copy the listing and post it yourself.</Text>
          <Button onPress={() => router.push('/connections')}>
            <Text>{s.ebay ? 'Connect eBay again' : 'Connect eBay'}</Text>
          </Button>
          {tools}
        </Card>
      )
    const f = item.facts
    const specifics = [f.brand && `Brand ${f.brand}`, f.size && `Size ${f.size}`, f.dept && `${f.dept}`].filter(Boolean).join(' · ') || 'None given'
    const publish = async () => {
      if (blocked) return setError('Fix the items flagged above before publishing.')
      if (!item.price) return setError('Set your price below first.')
      setBusy(true)
      setError(undefined)
      try {
        await saveItem(item) // the server publishes what's on screen: latest price and photos
      } catch {
        setBusy(false)
        return setError('Couldn’t save this item. Check your connection and try again.')
      }
      const r = await postToEbay(item, title, description, askZip ? zip : undefined)
      setBusy(false)
      if (r.ok) {
        success()
        updateItem(item.id, (it) => ({ listedOn: Array.from(new Set([...it.listedOn, 'ebay' as MarketId])), external: { ...(it.external ?? {}), ebay: { listingId: r.listingId, url: r.url } } }))
        onPosted({ confirmedBy: 'ebay', marketName: 'eBay', url: r.url, sandbox: s.ebay?.environment === 'sandbox' })
        return announce(r.already ? 'This item is already live on eBay.' : `Published to eBay in ${r.category}.`)
      }
      warn()
      if (r.needs === 'postalCode') setAskZip(true)
      setError(r.error)
      announce(r.error)
    }
    return (
      <Card className="gap-3 px-4 py-4">
        <View className="flex-row items-center gap-2">
          <Icon as={Send} size={18} className="text-primary" />
          <Text role="heading" className="flex-1 text-base font-semibold">
            Review before publishing
          </Text>
          {s.ebay?.environment === 'sandbox' ? (
            <Badge variant="secondary">
              <Text>Test site</Text>
            </Badge>
          ) : null}
        </View>
        <View className="bg-muted gap-2 rounded-lg p-3">
          <Row label="eBay account" value={preview?.account ?? 'Your connected account'} />
          <Row label="Title" value={title} />
          <Row label="Description" value={description} />
          <Row label="Photos" value={`${item.photos.length}`} />
          <Row label="Price" value={item.price ? `$${item.price}` : 'Not set yet'} />
          <Row label="Quantity" value="1" />
          <Row label="Condition" value={f.cond || 'Not given'} />
          <Row label="Item specifics" value={specifics} />
          <Row label="Shipping policy" value={preview?.policies?.shipping ?? 'Your eBay shipping policy'} />
          <Row label="Payment policy" value={preview?.policies?.payment ?? 'Your eBay payment policy'} />
          <Row label="Return policy" value={preview?.policies?.returns ?? 'Your eBay return policy'} />
          <Row label="Fees" value="eBay charges its own selling fees when the item sells. See eBay’s fee page for the current rates." />
        </View>
        <Text className="text-muted-foreground text-sm">eBay picks the category from the title. You can change it, and anything else, on eBay.</Text>
        {askZip ? (
          <Field label="ZIP code you ship from" helper="eBay needs it for shipping. You'll only be asked once.">
            <Input value={zip} onChangeText={(v) => setZip(v.replace(/[^0-9-]/g, '').slice(0, 10))} accessibilityLabel="ZIP code you ship from" keyboardType="number-pad" autoComplete="postal-code" textContentType="postalCode" placeholder="e.g. 94110" />
          </Field>
        ) : null}
        <ErrorLine error={error} />
        <Text className="text-sm">{DISCLOSURES['ebay-publish'].text}</Text>
        <Button size="lg" disabled={busy || blocked} onPress={publish}>
          {busy ? <ActivityIndicator color="white" /> : <Text>Publish to eBay</Text>}
        </Button>
      </Card>
    )
  }

  // ---------- Safari extension: development builds only (registry) ----------
  if (mode === 'extension') {
    const fill = async () => {
      setBusy(true)
      setError(undefined)
      try {
        const r = await fillOnMarketplace(mkt, item, fields)
        tap()
        onOpened()
        announce(`Opening ${m.name} in Safari${r.photos ? ` with ${r.photos} photos` : ''}.`)
      } catch {
        setError(`Couldn’t open ${m.name}. Try Copy listing instead.`)
      } finally {
        setBusy(false)
      }
    }
    const start = () => {
      if (extensionToldThisRun.has(mkt)) return fill()
      NativeAlert.alert('Before Listly fills the form', DISCLOSURES['safari-extension'].text, [
        { text: 'Post it myself instead', style: 'cancel' },
        {
          text: 'Continue',
          onPress: () => {
            extensionToldThisRun.add(mkt)
            acknowledgeDisclosure(s.userId, 'safari-extension', mkt)
            fill()
          },
        },
      ])
    }
    return (
      <Card className="gap-3 px-4 py-4">
        <View className="flex-row items-center gap-2">
          <Icon as={Compass} size={18} className="text-primary" />
          <Text className="flex-1 text-base font-semibold">Fill it in on {m.short} (test build)</Text>
        </View>
        <Text className="text-muted-foreground text-sm">
          Opens {m.short}'s sell page in Safari and fills the title, description, price and photos. You check it and tap {mkt === 'facebook' ? 'Publish' : 'List'} yourself.
        </Text>
        <ErrorLine error={error} />
        <Button size="lg" disabled={busy || blocked} onPress={start}>
          {busy ? <ActivityIndicator color="white" /> : <Text>Fill on {m.short}</Text>}
        </Button>
        <Button variant="ghost" size="sm" className="self-start" onPress={() => NativeAlert.alert('Turn on the Listly extension', SAFARI_STEPS.map((x, i) => `${i + 1}. ${x}`).join('\n'))}>
          <Text>First time?</Text>
        </Button>
        {tools}
      </Card>
    )
  }

  // ---------- Manual assist: the seller posts it ----------
  return (
    <Card className="gap-3 px-4 py-4">
      <Text role="heading" className="text-base font-semibold">
        Post it on {m.name}
      </Text>
      <View className="gap-1.5">
        {[`Copy the listing, or each field below.`, `Save the photos to your phone.`, `Open ${m.short}, paste it in and add the photos.`, `Post it on ${m.short}, then come back and tap “I posted it”.`].map((step, i) => (
          <View key={step} className="flex-row gap-2">
            <Text className="text-muted-foreground w-4 text-sm font-semibold">{i + 1}.</Text>
            <Text className="flex-1 text-sm">{step}</Text>
          </View>
        ))}
      </View>
      {mkt === 'depop' && DEPOP_PENDING ? <Text className="text-muted-foreground text-sm">Listly isn’t a Depop partner. Direct posting may come if Depop approves it.</Text> : null}
      <ErrorLine error={error} />
      {tools}
      <Button onPress={open}>
        <Icon as={ExternalLink} size={16} />
        <Text>Open {m.short}</Text>
      </Button>
    </Card>
  )
}

// Flow 1 · R-8, R-12, R-1, R-2 · S-15, S-18 · DD-07, DD-09, DD-12 · C-16 to C-21
export default function CopyListings() {
  const { s, updateItem, finishHaul } = useStore()
  const items = s.haul?.items ?? []
  const shown = MARKETS.filter((m) => !s.markets.length || s.markets.includes(m.id))
  const [sel, setSel] = useState(Math.max(0, items.findIndex((i) => i.drafted)))
  const [mkt, setMkt] = useState<MarketId>(shown[0].id)
  const [posted, setPosted] = useState<Posted | null>(null)
  const item = items[sel]
  const undrafted = items.filter((i) => !i.drafted).length

  const copy = async (field: string, label: string, value: string) => {
    await Clipboard.setStringAsync(value)
    tap()
    updateItem(item.id, (it) => ({ copied: { ...it.copied, [`${mkt}|${field}`]: true } }))
    announce(`${label} copied.`)
  }
  const finish = () => {
    if (!s.plan && undrafted) return router.push({ pathname: '/paywall', params: { reason: 'finish', count: String(undrafted) } })
    success()
    finishHaul()
    announce(`Haul finished. ${items.filter((i) => i.drafted).length} items ready to post.`)
    router.replace('/(tabs)')
  }
  if (!item) return null
  const fields = item.drafted ? draftFor(item, mkt) : []
  const withValue = fields.filter((f) => f.value)
  const copiedHere = withValue.filter((f) => item.copied[`${mkt}|${f.key}`]).length
  // Deterministic checks on every draft (docs/compliance/AI_LISTING_SAFEGUARDS.md): nothing the seller didn't say.
  const issues = item.drafted ? checkDraft(item.facts, fields) : []
  const blocked = issues.some((i) => i.severity === 'block')
  const status = channelStatus({
    market: mkt,
    drafted: item.drafted,
    touched: Object.keys(item.copied).some((k) => k.startsWith(`${mkt}|`)),
    sellerConfirmed: item.listedOn.includes(mkt) && !(mkt === 'ebay' && item.external?.ebay),
    apiListingId: mkt === 'ebay' ? item.external?.ebay?.listingId : null,
    sale: item.sale ?? null,
    removed: item.removed,
  })

  return (
    <Screen
      tone="grouped"
      right={
        <Badge variant="accent" accessibilityLabel={!s.plan ? `${s.freeLeft} of your 3 free listings left` : undefined}>
          <Text>{!s.plan ? `${s.freeLeft} of 3 free left` : s.plan === 'pass' ? 'Clear-out Pass' : 'Reseller plan'}</Text>
        </Badge>
      }
      footer={
        <>
          <Button size="lg" onPress={finish}>
            <Text>Finish haul</Text>
          </Button>
          {!s.plan && undrafted ? (
            <Text className="text-muted-foreground text-center text-sm">
              {undrafted} {undrafted === 1 ? 'item' : 'items'} still to draft. Finishing asks you to pick a plan.
            </Text>
          ) : null}
        </>
      }
    >
      <Title sub="Check each listing, then publish it or post it yourself.">Ready to post</Title>

      {s.plan && undrafted ? (
        <Alert icon={CircleCheck} className="bg-success-soft border-transparent" iconClassName="text-success">
          <AlertTitle className="text-success">{s.plan === 'pass' ? 'Clear-out Pass active for 30 days' : 'Reseller plan started'}</AlertTitle>
          <AlertDescription className="text-foreground">
            Draft your other {undrafted} {undrafted === 1 ? 'item' : 'items'} now. Their photos and answers are saved.
          </AlertDescription>
          <Button size="sm" className="mt-3 self-start" onPress={() => router.push('/haul/drafting')}>
            <Text>
              Draft {undrafted} more {undrafted === 1 ? 'item' : 'items'}
            </Text>
          </Button>
        </Alert>
      ) : null}

      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 12, paddingHorizontal: 16 }} style={{ marginHorizontal: -16 }}>
        {items.map((it, i) => {
          const on = i === sel
          return (
            <Pressable
              key={it.id}
              accessibilityRole="tab"
              accessibilityState={{ selected: on }}
              accessibilityLabel={`${i + 1}, ${it.name}${it.drafted ? '' : ', locked'}`}
              onPress={() => {
                tap()
                setSel(i)
              }}
              className={cn('bg-card w-[116px] gap-2 rounded-xl border-2 p-2', on ? 'border-primary' : it.drafted ? 'border-transparent' : 'border-border border-dashed')}
            >
              <View>
                <Thumb uri={it.photos[0]} size={96} radius={8} />
                {!it.drafted ? (
                  <View className="bg-card absolute right-1.5 top-1.5 size-6 items-center justify-center rounded-full">
                    <Icon as={Lock} size={12} className="text-muted-foreground" />
                  </View>
                ) : null}
              </View>
              <Text className="text-sm font-semibold" numberOfLines={2}>
                {it.name}
              </Text>
            </Pressable>
          )
        })}
      </ScrollView>

      {!item.drafted ? (
        <Animated.View entering={FadeIn.duration(200)}>
          <Card className="gap-4 px-4 py-5">
            <View className="flex-row items-center gap-3">
              <View className="bg-muted size-11 items-center justify-center rounded-full">
                <Icon as={Lock} size={20} className="text-muted-foreground" />
              </View>
              <View className="flex-1 gap-0.5">
                <Text className="text-base font-semibold">{item.name} is saved, ready to draft</Text>
                <Text className="text-muted-foreground text-sm">Your 3 free listings are used. Its photos and answers are kept.</Text>
              </View>
            </View>
            <Button onPress={() => router.push({ pathname: '/paywall', params: { reason: 'draft', count: String(undrafted) } })}>
              <Text>Draft this item</Text>
            </Button>
          </Card>
        </Animated.View>
      ) : (
        <Animated.View key={`${item.id}-${mkt}`} entering={FadeIn.duration(200)} className="gap-4">
          <Tabs value={mkt} onValueChange={(v) => { tap(); setMkt(v as MarketId) }}>
            <TabsList className="w-full">
              {shown.map((m) => (
                <TabsTrigger key={m.id} value={m.id} className="flex-1">
                  <Text numberOfLines={1}>{m.short}</Text>
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
          <Alert icon={Info} className="border-transparent bg-muted">
            <AlertDescription className="text-foreground text-sm">{DISCLOSURES['ai-draft'].text}</AlertDescription>
          </Alert>
          {issues.length ? (
            <Alert icon={CircleAlert} className="border-destructive" iconClassName="text-destructive">
              <AlertTitle className="text-destructive">Check this listing before you post it</AlertTitle>
              {issues.map((i) => (
                <AlertDescription key={i.code + i.field + i.detail} className="text-foreground text-sm">
                  {i.detail}
                </AlertDescription>
              ))}
            </Alert>
          ) : null}
          <PostPanel
            item={item}
            mkt={mkt}
            fields={fields}
            blocked={blocked}
            onPosted={setPosted}
            onOpened={() => updateItem(item.id, (it) => ({ copied: { ...it.copied, [`${mkt}|opened`]: true } }))}
            onCopiedAll={() => updateItem(item.id, (it) => ({ copied: { ...it.copied, ...Object.fromEntries(fields.filter((f) => f.value).map((f) => [`${mkt}|${f.key}`, true])) } }))}
          />
          <View className="flex-row items-center justify-between px-1">
            <Text role="heading" className="text-muted-foreground text-xs font-semibold uppercase tracking-wider">
              {MARKETS.find((m) => m.id === mkt)?.name} listing
            </Text>
            <Badge variant={copiedHere === withValue.length ? 'success' : 'secondary'}>
              <Text>
                {copiedHere} of {withValue.length} copied
              </Text>
            </Badge>
          </View>
          <View className="bg-card border-border overflow-hidden rounded-xl border">
            {fields.map((f, i) => {
              const done = item.copied[`${mkt}|${f.key}`]
              return (
                <View key={f.key} className={cn('gap-2 px-4 py-3.5', i && 'border-border border-t')}>
                  <View className="flex-row items-center justify-between gap-3">
                    <Text className="text-muted-foreground text-sm font-medium">{f.label}</Text>
                    {f.value ? (
                      <Button size="sm" variant={done ? 'ghost' : 'secondary'} accessibilityLabel={done ? `${f.label} copied. Copy again` : `Copy ${f.label.toLowerCase()}`} onPress={() => copy(f.key, f.label, f.value!)}>
                        <Icon as={done ? CircleCheck : Copy} size={16} className={done ? 'text-success' : undefined} />
                        <Text className={done ? 'text-success' : undefined}>{done ? 'Copied' : 'Copy'}</Text>
                      </Button>
                    ) : null}
                  </View>
                  {f.value ? (
                    <Text selectable className="text-base leading-6">
                      {f.value}
                    </Text>
                  ) : (
                    <Text className="text-muted-foreground text-base">Not given — left out of this listing</Text>
                  )}
                  {f.limit && f.value ? (
                    <Text className={cn('text-xs', f.value.length > f.limit ? 'text-destructive font-semibold' : 'text-muted-foreground')}>
                      {f.value.length} of {f.limit} characters{f.value.length > f.limit ? ' — over the limit' : ''}
                    </Text>
                  ) : null}
                </View>
              )
            })}
          </View>
          <Card className="gap-3 px-4 py-4">
            <Field label="Your price" helper="You set the price. Listly doesn't guess it.">
              <Input value={item.price} onChangeText={(v) => updateItem(item.id, { price: v.replace(/[^0-9.]/g, '') })} accessibilityLabel="Your price" placeholder="$0.00" keyboardType="decimal-pad" />
            </Field>
            <Button size="sm" variant="secondary" className="self-start" disabled={!item.price} onPress={() => copy('price', 'Price', item.price)}>
              <Icon as={Copy} size={16} />
              <Text>Copy price</Text>
            </Button>
          </Card>
          {/* S-17: record where it's live, so the sold checklist knows where to take it down. */}
          {/* S-17: the seller says where it's live, so the sold checklist knows where to take it down. Never shown as verified. */}
          {status === 'api_verified' ? null : item.listedOn.includes(mkt) ? (
            <View className="bg-success-soft gap-3 rounded-xl p-4">
              <View className="flex-row items-center gap-3" accessible accessibilityLabel={`${STATUS_LABEL.seller_confirmed} on ${MARKETS.find((m) => m.id === mkt)?.name}`}>
                <Icon as={CircleCheck} size={20} className="text-success" />
                <Text className="text-success flex-1 text-base font-semibold">{STATUS_LABEL.seller_confirmed}</Text>
                <Button variant="ghost" size="sm" onPress={() => updateItem(item.id, (it) => ({ listedOn: it.listedOn.filter((m) => m !== mkt) }))}>
                  <Text>Undo</Text>
                </Button>
              </View>
              <Field label="Listing link (optional)" helper={`Paste the ${MARKETS.find((m) => m.id === mkt)?.short} link so you can open it from Listly.`}>
                <Input
                  value={item.links?.[mkt] ?? ''}
                  onChangeText={(v) => updateItem(item.id, (it) => ({ links: { ...(it.links ?? {}), [mkt]: v.trim() } }))}
                  accessibilityLabel="Listing link"
                  placeholder="https://"
                  autoCapitalize="none"
                  autoCorrect={false}
                  keyboardType="url"
                  textContentType="URL"
                />
              </Field>
            </View>
          ) : (
            <Button
              size="lg"
              variant="outline"
              onPress={() => {
                success()
                updateItem(item.id, (it) => ({ listedOn: [...it.listedOn, mkt] }))
                setPosted({ confirmedBy: 'seller', marketName: MARKETS.find((m) => m.id === mkt)?.name ?? mkt })
                announce(`Marked listed on ${MARKETS.find((m) => m.id === mkt)?.name}.`)
              }}
            >
              <Icon as={CircleCheck} size={18} />
              <Text>I posted it on {MARKETS.find((m) => m.id === mkt)?.short}</Text>
            </Button>
          )}
          {status === 'awaiting_confirmation' && !item.listedOn.includes(mkt) ? <Text className="text-muted-foreground text-center text-sm">{STATUS_LABEL.awaiting_confirmation}.</Text> : null}
        </Animated.View>
      )}
      <PostedSheet item={item} posted={posted} onClose={() => setPosted(null)} onView={posted?.url ? () => Linking.openURL(posted.url!) : undefined} />
    </Screen>
  )
}
