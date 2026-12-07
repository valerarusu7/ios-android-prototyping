// Viewer toolbar: screen picker and display toggles.
import type { ReactNode } from 'react'
import { DEMOS, EXAMPLE_SCREENS, PROTOTYPE_SCREENS } from './f7/catalog.ts'
import { HOME_SCREEN, type ShellSettings } from './shell-settings.ts'

interface ShellToolbarProps {
  readonly settings: ShellSettings
  /** Whether the design system has any tokens to apply. */
  readonly tokensAvailable: boolean
  readonly onChange: (next: ShellSettings) => void
}

export function ShellToolbar({
  settings,
  tokensAvailable,
  onChange,
}: ShellToolbarProps): ReactNode {
  const update = (patch: Partial<ShellSettings>): void => onChange({ ...settings, ...patch })
  return (
    <>
      <strong>Framework7: iOS | Android</strong>
      <button type="button" onClick={() => update({ screen: HOME_SCREEN })}>
        Home
      </button>
      <label>
        Screen{' '}
        <select
          value={settings.screen}
          onChange={(event) => update({ screen: event.target.value })}
        >
          <option value={HOME_SCREEN}>Home</option>
          <optgroup label="Working prototypes">
            <option value="prototypes">All working prototypes</option>
            {PROTOTYPE_SCREENS.map((entry) => (
              <option key={entry.slug} value={entry.slug}>
                {entry.name}
              </option>
            ))}
          </optgroup>
          <optgroup label="Examples">
            <option value="examples">All examples</option>
            {EXAMPLE_SCREENS.map((entry) => (
              <option key={entry.slug} value={entry.slug}>
                {entry.name}
              </option>
            ))}
          </optgroup>
          <optgroup label="Framework7 components">
            {DEMOS.map((entry) => (
              <option key={entry.slug} value={entry.slug}>
                {entry.name}
              </option>
            ))}
          </optgroup>
        </select>
      </label>
      <label>
        <input
          type="checkbox"
          checked={settings.dark}
          onChange={(event) => update({ dark: event.target.checked })}
        />{' '}
        Dark
      </label>
      <label
        title={
          tokensAvailable
            ? 'Turn off to compare with stock platform styling'
            : 'Add tokens to src/tokens/design-tokens.json'
        }
      >
        <input
          type="checkbox"
          disabled={!tokensAvailable}
          checked={settings.tokens}
          onChange={(event) => update({ tokens: event.target.checked })}
        />{' '}
        {tokensAvailable ? 'Design tokens' : 'Design tokens (none set)'}
      </label>
      <label>
        <input
          type="checkbox"
          checked={settings.sync}
          onChange={(event) => update({ sync: event.target.checked })}
        />{' '}
        Sync navigation
      </label>
    </>
  )
}
