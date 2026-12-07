// /                                -> viewer: the same Framework7 app in two phones (iOS | Android)
// /?f7=ios|md&screen=<slug>&...    -> one Framework7 app in one theme (loaded by each phone iframe)
import { createRoot } from 'react-dom/client'

const container = document.querySelector('#root')
if (container === null) {
  throw new Error('index.html is missing the #root element')
}
const root = createRoot(container)
const params = new URLSearchParams(location.search)

if (params.has('f7')) {
  const { readPhoneConfig } = await import('./f7/phone-config.ts')
  const config = readPhoneConfig(params)
  if (config.tokens) {
    // No tokens -> stock platform styling (Apple HIG / Material 3). Tokens -> applied on top.
    const { applyTokens } = await import('./tokens/f7-theme.ts')
    applyTokens()
  }
  const { PhoneApp } = await import('./f7/PhoneApp.tsx')
  root.render(<PhoneApp config={config} />)
} else {
  const { CompareShell } = await import('./CompareShell.tsx')
  root.render(<CompareShell />)
}
