// Keeps both phones on the same page: each phone reports its route to the viewer (parent window),
// and the viewer forwards it to the other phone.
import type { View } from 'framework7/types'
import { isNavigateMessage, type Platform, type RouteMessage } from '../platform.ts'

export function syncNavigation(view: View.View, platform: Platform, startUrl: string): void {
  const { router } = view
  let navigatingFromRemote = false

  router.on('routeChanged', (route) => {
    if (navigatingFromRemote) {
      navigatingFromRemote = false
      return
    }
    const message: RouteMessage = { type: 'f7-route', from: platform, url: route.url }
    window.parent.postMessage(message, location.origin)
  })

  window.addEventListener('message', (event: MessageEvent<unknown>) => {
    if (event.origin !== location.origin || !isNavigateMessage(event.data)) {
      return
    }
    const { url } = event.data
    if (router.currentRoute.url === url) {
      return
    }
    navigatingFromRemote = true
    if (router.history.at(-2) === url) {
      router.back()
    } else {
      router.navigate(url)
    }
  })

  if (startUrl !== '/') {
    router.navigate(startUrl, { animate: false })
  }
}
