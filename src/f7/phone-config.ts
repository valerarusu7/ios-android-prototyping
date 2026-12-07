// Reads the phone iframe's query string: /?f7=ios|md&screen=<slug>&dark=0|1&tokens=0|1
import { findTabbedFlow } from '../flows/all-flows.ts'
import type { FlowTab } from '../flows/define-flow.ts'
import type { Platform } from '../platform.ts'
import { hasTokens } from '../tokens/f7-theme.ts'

/** One navigation stack, or a tab bar with one stack per tab (a tabbed flow). */
type PhoneLayout =
  | { readonly kind: 'stack'; readonly startUrl: string }
  | { readonly kind: 'tabs'; readonly tabs: readonly FlowTab[] }

function readLayout(screen: string | null): PhoneLayout {
  if (screen === null || screen === 'home') {
    return { kind: 'stack', startUrl: '/' }
  }
  const tabbed = findTabbedFlow(screen)
  return tabbed === undefined
    ? { kind: 'stack', startUrl: `/${screen}/` }
    : { kind: 'tabs', tabs: tabbed.tabs }
}

export interface PhoneConfig {
  readonly platform: Platform
  readonly layout: PhoneLayout
  readonly dark: boolean
  /** Design tokens apply: some are set and the viewer has not switched them off. */
  readonly tokens: boolean
}

export function readPhoneConfig(params: URLSearchParams): PhoneConfig {
  return {
    platform: params.get('f7') === 'md' ? 'md' : 'ios',
    layout: readLayout(params.get('screen')),
    dark: params.get('dark') === '1',
    tokens: hasTokens() && params.get('tokens') !== '0',
  }
}
