// Relays navigation between the phone iframes so both phones stay on the same page, and handles a
// phone's request to open a screen in both phones (entering a tabbed flow).
import { type RefObject, useEffect } from 'react'
import { isOpenRequest, isPhoneEvent, otherPlatform, type Platform } from './platform.ts'

export type PhoneFrames = Partial<Record<Platform, HTMLIFrameElement | null>>

export function useNavigationRelay(
  enabled: boolean,
  frames: RefObject<PhoneFrames>,
  onOpen: (screen: string) => void,
): void {
  useEffect(() => {
    const onMessage = (event: MessageEvent<unknown>): void => {
      if (event.origin !== location.origin) {
        return
      }
      if (isOpenRequest(event.data)) {
        onOpen(event.data.screen)
      } else if (enabled && isPhoneEvent(event.data)) {
        frames.current[otherPlatform(event.data.from)]?.contentWindow?.postMessage(
          event.data,
          location.origin,
        )
      }
    }
    window.addEventListener('message', onMessage)
    return (): void => {
      window.removeEventListener('message', onMessage)
    }
  }, [enabled, frames, onOpen])
}
