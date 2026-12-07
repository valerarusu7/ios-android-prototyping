// Reads the phone iframe's query string: /?f7=ios|md&screen=<slug>&dark=0|1&tokens=0|1
import type { Platform } from '../platform.ts'
import { hasTokens } from '../tokens/f7-theme.ts'

export interface PhoneConfig {
  readonly platform: Platform
  readonly startUrl: string
  readonly dark: boolean
  /** Design tokens apply: some are set and the viewer has not switched them off. */
  readonly tokens: boolean
}

export function readPhoneConfig(params: URLSearchParams): PhoneConfig {
  const screen = params.get('screen')
  return {
    platform: params.get('f7') === 'md' ? 'md' : 'ios',
    startUrl: screen === null || screen === 'home' ? '/' : `/${screen}/`,
    dark: params.get('dark') === '1',
    tokens: hasTokens() && params.get('tokens') !== '0',
  }
}
