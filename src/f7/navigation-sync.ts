// Keeps both phones on the same page: each phone reports its navigation (per view, and tab
// switches) to the viewer, which replays it in the other phone. Events caused by a replay are not
// reported back, so the phones never echo each other.
import type Framework7 from 'framework7/lite-bundle'
import type { View } from 'framework7/types'
import { isPhoneEvent, type PhoneEvent, type Platform } from '../platform.ts'

const MAIN_VIEW = 'main'

/** Views currently navigating because of a replayed event. */
const replayingViews = new Set<string>()
let replayingTab = false

const viewId = (view: View.View): string => (view.el.id === '' ? MAIN_VIEW : view.el.id)

/**
 * Compares routes by path only: Framework7 appends the iframe's own query string (`?f7=ios…` vs
 * `?f7=md…`) to a View's first URL, so full URLs differ between the phones.
 */
const pathOf = (url: string): string => url.split('?', 1)[0] ?? url

const report = (event: PhoneEvent): void => {
  window.parent.postMessage(event, location.origin)
}

function replay(app: Framework7, event: PhoneEvent): void {
  if (event.type === 'f7-tab') {
    const tab = document.querySelector<HTMLElement>(`#${event.tab}`)
    if (tab !== null && !tab.classList.contains('tab-active')) {
      replayingTab = true
      app.tab.show(tab)
    }
    return
  }
  const selector = event.view === MAIN_VIEW ? '.view-main' : `#${event.view}`
  const { router } = app.views.get(selector)
  if (router.currentRoute.path === event.url) {
    return
  }
  replayingViews.add(event.view)
  const previous = router.history.at(-2)
  if (previous !== undefined && pathOf(previous) === event.url) {
    router.back()
  } else {
    router.navigate(event.url)
  }
}

/** Reports every route change of this view. */
export function syncView(view: View.View, platform: Platform): void {
  const id = viewId(view)
  view.router.on('routeChanged', (route) => {
    if (replayingViews.delete(id)) {
      return
    }
    report({ type: 'f7-route', from: platform, view: id, url: route.path })
  })
}

/** Reports tab switches and replays the other phone's navigation. Call once per app. */
export function syncApp(app: Framework7, platform: Platform): void {
  app.on('tabShow', (tab: HTMLElement) => {
    if (replayingTab) {
      replayingTab = false
      return
    }
    if (tab.id !== '') {
      report({ type: 'f7-tab', from: platform, tab: tab.id })
    }
  })
  window.addEventListener('message', (event: MessageEvent<unknown>) => {
    if (
      event.origin === location.origin &&
      isPhoneEvent(event.data) &&
      event.data.from !== platform
    ) {
      replay(app, event.data)
    }
  })
}
