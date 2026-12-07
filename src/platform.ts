// Shared types for the two phones and the messages the viewer relays between them.

/** Optional fields so a received message can be checked field by field. */
interface MessageShape {
  readonly type?: unknown
  readonly from?: unknown
  readonly view?: unknown
  readonly url?: unknown
  readonly tab?: unknown
  readonly screen?: unknown
}

const isMessageShape = (data: unknown): data is MessageShape =>
  typeof data === 'object' && data !== null

const isPlatform = (value: unknown): value is Platform => value === 'ios' || value === 'md'

/** A phone's view navigated (`view` is the View's id, or `main`). */
interface RouteEvent {
  readonly type: 'f7-route'
  readonly from: Platform
  readonly view: string
  readonly url: string
}

/** A phone switched tabs in a tabbed flow (`tab` is the tab View's id). */
interface TabEvent {
  readonly type: 'f7-tab'
  readonly from: Platform
  readonly tab: string
}

export type Platform = 'ios' | 'md'

/** Navigation in one phone that the viewer replays in the other phone. */
export type PhoneEvent = RouteEvent | TabEvent

/** A phone asks the viewer to open a screen in both phones (needed to enter a tabbed flow). */
export interface OpenRequest {
  readonly type: 'f7-open'
  readonly screen: string
}

export const otherPlatform = (platform: Platform): Platform => (platform === 'ios' ? 'md' : 'ios')

export const isPhoneEvent = (data: unknown): data is PhoneEvent =>
  isMessageShape(data) &&
  isPlatform(data.from) &&
  ((data.type === 'f7-route' && typeof data.view === 'string' && typeof data.url === 'string') ||
    (data.type === 'f7-tab' && typeof data.tab === 'string'))

export const isOpenRequest = (data: unknown): data is OpenRequest =>
  isMessageShape(data) && data.type === 'f7-open' && typeof data.screen === 'string'
