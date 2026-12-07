// Opens a screen in both phones through the viewer. Entering a tabbed flow switches the phone app
// to a different layout (one View per tab), so it can't be a normal in-app navigation.
import type { OpenRequest } from '../platform.ts'

export function openInViewer(screen: string): void {
  if (globalThis.top === globalThis.self) {
    // Opened outside the viewer: reload this phone on the new screen.
    const params = new URLSearchParams(location.search)
    params.set('screen', screen)
    location.assign(`/?${params.toString()}`)
    return
  }
  const request: OpenRequest = { type: 'f7-open', screen }
  window.parent.postMessage(request, location.origin)
}
