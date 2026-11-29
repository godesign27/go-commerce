import { Camera, Mic, Send, type LucideIcon } from 'lucide-react-native'

/** How a haul works, in three steps. Shown on Welcome and on a new seller's Home (R-37). Keep in step with Help. */
export const HOWTO: { icon: LucideIcon; title: string; body: string }[] = [
  { icon: Camera, title: 'Photograph the pile', body: '2 to 4 photos of each item. Listly sorts them into items.' },
  { icon: Mic, title: 'Say what you know', body: 'Brand, size, flaws and condition. Listly never makes facts up.' },
  { icon: Send, title: 'List on every marketplace', body: 'Listly posts to eBay for you. For the others, you copy the listing Listly writes and post it yourself.' },
]
