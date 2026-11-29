import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { goThemes, themes } from './src/themes/index.ts'
import { placeCoachmark, rectsOverlap } from './src/components/coachmarkLayout.ts'

const read = (path) => readFile(new URL(path, import.meta.url), 'utf8')
const skill = await read('./skills/tamagui-theme-generator/SKILL.md')
const source = JSON.parse(await read('./src/themes/emerald-cyber.json'))
const example = skill.match(/```json\n([\s\S]*?)\n```/)
assert.ok(example, 'The skill must include its example JSON')
assert.deepEqual(source, JSON.parse(example[1]))
assert.deepEqual(source.schemes, { light: true, dark: true })
assert.deepEqual(Object.keys(themes.light).sort(), Object.keys(themes.dark).sort())

function luminance(hex) {
  const channels = hex.slice(1).match(/../g).map((value) => {
    const srgb = Number.parseInt(value, 16) / 255
    return srgb <= 0.04045 ? srgb / 12.92 : ((srgb + 0.055) / 1.055) ** 2.4
  })
  return channels[0] * 0.2126 + channels[1] * 0.7152 + channels[2] * 0.0722
}

// Every app accent, light and dark, must keep the same roles and pass text contrast (DESIGN.md, "Colour").
const allThemes = Object.entries(goThemes).flatMap(([accent, pair]) => {
  assert.deepEqual(Object.keys(pair.light).sort(), Object.keys(pair.dark).sort(), `${accent} light and dark roles differ`)
  assert.deepEqual(Object.keys(pair.light).sort(), Object.keys(themes.light).sort(), `${accent} roles differ from the default`)
  return Object.entries(pair).map(([scheme, theme]) => [`${accent} ${scheme}`, theme])
})

for (const [name, theme] of allThemes) {
  const textPairs = [
    ['color', 'background'],
    ['color', 'surface'],
    ['color', 'groupedBackground'],
    ['mutedColor', 'surface'],
    ['mutedColor', 'background'],
    ['actionColor', 'actionBackground'],
    ['actionColor', 'actionPressed'],
  ]

  for (const [foreground, background] of textPairs) {
    const values = [luminance(theme[foreground]), luminance(theme[background])]
    const ratio = (Math.max(...values) + 0.05) / (Math.min(...values) + 0.05)
    assert.ok(ratio >= 4.5, `${name} ${foreground}/${background} contrast is ${ratio.toFixed(2)}`)
  }
}

const manifest = JSON.parse(await read('./contracts/components.json'))
const entry = await read('./src/index.ts')
for (const component of Object.keys(manifest.components)) {
  assert.match(entry, new RegExp(`export \\{ ${component},`))
}

// GoCoachmark never covers its target: below by default, flipped above near the bottom, capped and scrolling when
// it fits on neither side (largest Dynamic Type on a landscape phone), on portrait and landscape phones.
const containers = [{ width: 390, height: 844 }, { width: 844, height: 390 }, { width: 320, height: 568 }]
const insets = { top: 47, bottom: 34 }
for (const container of containers) {
  for (const bubbleHeight of [120, 260, 900]) {
    for (const y of [60, container.height / 2, container.height - 120]) {
      for (const x of [0, container.width / 2 - 22, container.width - 44]) {
        const target = { x, y, width: 44, height: 44 }
        const p = placeCoachmark({ target, bubbleHeight, container, insets })
        const bubble = { x: p.left, y: p.top, width: p.width, height: p.maxHeight ?? bubbleHeight }
        const where = `${container.width}x${container.height} target ${x},${y} bubble ${bubbleHeight}`
        assert.ok(!rectsOverlap(bubble, target), `coachmark covers its target at ${where}`)
        assert.ok(p.left >= 16 && p.left + p.width <= container.width - 16, `coachmark leaves the gutter at ${where}`)
        assert.ok(p.arrowLeft >= 12 && p.arrowLeft <= p.width - 24, `coachmark arrow sits on a corner at ${where}`)
      }
    }
  }
}
assert.equal(placeCoachmark({ target: { x: 100, y: 100, width: 44, height: 44 }, bubbleHeight: 120, container: containers[0], insets }).side, 'below')
assert.equal(placeCoachmark({ target: { x: 100, y: 760, width: 44, height: 44 }, bubbleHeight: 120, container: containers[0], insets }).side, 'above')
// A side camera (iPhone Duo outer screen, 84 pt on the right): the bubble stays clear of it.
for (const x of [0, 200, 382]) {
  const p = placeCoachmark({ target: { x, y: 200, width: 44, height: 44 }, bubbleHeight: 120, container: { width: 466, height: 678 }, insets: { top: 0, bottom: 34, right: 84 } })
  assert.ok(p.left >= 16 && p.left + p.width <= 466 - 84 - 16, `coachmark enters the side inset at target x ${x}`)
}
// A control scrolled out of view: the bubble stays on screen at the nearest edge.
for (const y of [-200, 1200]) {
  const p = placeCoachmark({ target: { x: 100, y, width: 44, height: 44 }, bubbleHeight: 120, container: containers[0], insets })
  assert.ok(p.offscreen && p.top >= insets.top + 16 && p.top + 120 <= containers[0].height - insets.bottom - 16, `offscreen bubble leaves the screen at y ${y}`)
}

console.log('Theme example, text contrast, component contract exports, and coachmark placement passed.')
