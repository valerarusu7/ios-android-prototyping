// Viewer state: which screen both phones show and how they are displayed.
import type { Platform } from './platform.ts'

export interface ShellSettings {
  readonly screen: string
  readonly dark: boolean
  readonly tokens: boolean
  readonly sync: boolean
}

export const HOME_SCREEN = 'home'

/** URL a phone iframe loads (read back by `readPhoneConfig`). */
export function phoneUrl(platform: Platform, settings: ShellSettings): string {
  const query = new URLSearchParams({
    f7: platform,
    screen: settings.screen,
    dark: settings.dark ? '1' : '0',
    tokens: settings.tokens ? '1' : '0',
  })
  return `/?${query.toString()}`
}
