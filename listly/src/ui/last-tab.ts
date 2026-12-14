// The last real tab the seller was on, so the New haul tab can hand them back to it (DD-48, app/(tabs)/new.tsx).
export type TabHref = '/' | '/listings' | '/profit' | '/profile'

let lastTab: TabHref = '/'
export const setLastTab = (href: TabHref) => {
  lastTab = href
}
export const previousTab = () => lastTab
