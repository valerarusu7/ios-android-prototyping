// Shared types for the two phones and the messages the viewer relays between them.

/** Optional fields so a received message can be checked field by field. */
interface MessageShape {
  readonly type?: unknown
  readonly url?: unknown
  readonly from?: unknown
}

const isMessageShape = (data: unknown): data is MessageShape =>
  typeof data === 'object' && data !== null

export type Platform = 'ios' | 'md'

/** A phone reports that its route changed. */
export interface RouteMessage {
  readonly type: 'f7-route'
  readonly from: Platform
  readonly url: string
}

/** The viewer asks a phone to navigate to a route. */
export interface NavigateMessage {
  readonly type: 'f7-navigate'
  readonly url: string
}

export const otherPlatform = (platform: Platform): Platform => (platform === 'ios' ? 'md' : 'ios')

export const isRouteMessage = (data: unknown): data is RouteMessage =>
  isMessageShape(data) &&
  data.type === 'f7-route' &&
  typeof data.url === 'string' &&
  (data.from === 'ios' || data.from === 'md')

export const isNavigateMessage = (data: unknown): data is NavigateMessage =>
  isMessageShape(data) && data.type === 'f7-navigate' && typeof data.url === 'string'
