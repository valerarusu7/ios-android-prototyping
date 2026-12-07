// Relays navigation between the phone iframes so both phones stay on the same page.
import { type RefObject, useEffect } from 'react'
import { isRouteMessage, type NavigateMessage, otherPlatform, type Platform } from './platform.ts'

export type PhoneFrames = Partial<Record<Platform, HTMLIFrameElement | null>>

export function useNavigationRelay(enabled: boolean, frames: RefObject<PhoneFrames>): void {
  useEffect(() => {
    if (!enabled) {
      return
    }
    const onMessage = (event: MessageEvent<unknown>): void => {
      if (event.origin !== location.origin || !isRouteMessage(event.data)) {
        return
      }
      const message: NavigateMessage = { type: 'f7-navigate', url: event.data.url }
      frames.current[otherPlatform(event.data.from)]?.contentWindow?.postMessage(
        message,
        location.origin,
      )
    }
    window.addEventListener('message', onMessage)
    return (): void => {
      window.removeEventListener('message', onMessage)
    }
  }, [enabled, frames])
}
