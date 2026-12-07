// Viewer: toolbar + two phones running the same Framework7 app (iOS theme | Material theme).
import { type ReactNode, useCallback, useRef, useState } from 'react'
import { type DeviceSize, DeviceStage } from './DeviceStage.tsx'
import type { Platform } from './platform.ts'
import { ShellToolbar } from './ShellToolbar.tsx'
import { HOME_SCREEN, phoneUrl, type ShellSettings } from './shell-settings.ts'
import { hasTokens } from './tokens/f7-theme.ts'
import { type PhoneFrames, useNavigationRelay } from './use-navigation-relay.ts'

const TOKENS_AVAILABLE = hasTokens()
const PHONE_TITLES: Readonly<Record<Platform, string>> = { ios: 'iOS phone', md: 'Android phone' }

export function CompareShell(): ReactNode {
  const [settings, setSettings] = useState<ShellSettings>({
    screen: HOME_SCREEN,
    dark: false,
    tokens: TOKENS_AVAILABLE,
    sync: true,
  })
  const frames = useRef<PhoneFrames>({})
  const openScreen = useCallback((screen: string): void => {
    setSettings((current) => ({ ...current, screen }))
  }, [])
  useNavigationRelay(settings.sync, frames, openScreen)

  const renderPhone =
    (platform: Platform) =>
    (device: DeviceSize): ReactNode => {
      const src = phoneUrl(platform, settings)
      return (
        <iframe
          key={src}
          ref={(element) => {
            frames.current[platform] = element
          }}
          title={PHONE_TITLES[platform]}
          src={src}
          width={device.width}
          height={device.height}
        />
      )
    }

  return (
    <DeviceStage
      toolbar={
        <ShellToolbar
          settings={settings}
          tokensAvailable={TOKENS_AVAILABLE}
          onChange={setSettings}
        />
      }
      phones={[
        { key: 'ios', label: 'iOS', render: renderPhone('ios') },
        { key: 'md', label: 'Android', render: renderPhone('md') },
      ]}
    />
  )
}
