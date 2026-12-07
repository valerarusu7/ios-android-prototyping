// Design tokens -> Framework7 theme. Framework7's own theming API (CSS custom properties plus the
// App `colors` param) does the work; no components are changed.
import tokens from './design-tokens.json' with { type: 'json' }

type TokenPlatform = 'ios' | 'android'
type ColorMode = 'light' | 'dark'
type TokenTree = Readonly<Record<string, unknown>>

/**
 * Semantic token -> the Framework7 CSS variables it drives. The mapping is the same on both
 * platforms; Framework7 then applies its own iOS / Material layout around these values.
 */
const MAP: Readonly<Record<string, readonly string[]>> = {
  'color.background': ['--f7-page-bg-color'],
  'color.surface': [
    '--f7-list-strong-bg-color',
    '--f7-block-strong-bg-color',
    '--f7-card-bg-color',
  ],
  'color.text': ['--f7-text-color'],
  'color.text-secondary': ['--f7-block-title-text-color'],
  'radius.control': ['--f7-button-border-radius'],
  'radius.container': [
    '--f7-list-inset-border-radius',
    '--f7-block-inset-border-radius',
    '--f7-card-border-radius',
  ],
  'radius.dialog': ['--f7-dialog-border-radius'],
  'font.family': ['--f7-font-family'],
  'size.control-height': ['--f7-button-height'],
  'size.control-height-large': ['--f7-button-large-height'],
}

const PLATFORMS: readonly TokenPlatform[] = ['ios', 'android']
const MODES: readonly ColorMode[] = ['light', 'dark']
const WHITESPACE = /\s/u

const isTree = (node: unknown): node is TokenTree =>
  typeof node === 'object' && node !== null && !Array.isArray(node)

function lookup(path: string): unknown {
  let node: unknown = tokens
  for (const key of path.split('.')) {
    if (!isTree(node)) {
      return
    }
    node = node[key]
  }
  return node
}

const isToken = (node: unknown): node is { readonly $value: unknown } =>
  isTree(node) && '$value' in node

const isDefined = (value: string | undefined): value is string => value !== undefined

const quoteFont = (family: string): string => (WHITESPACE.test(family) ? `"${family}"` : family)

const isStringList = (value: unknown): value is readonly string[] =>
  Array.isArray(value) && value.every((item) => typeof item === 'string')

/** A token's CSS value: a string, or a font-family list. */
function tokenValue(node: unknown): string | undefined {
  const raw = isToken(node) ? node.$value : undefined
  if (typeof raw === 'string') {
    return raw
  }
  return isStringList(raw) ? raw.map(quoteFont).join(', ') : undefined
}

/** Lookup order: platform override, then shared. Colors are looked up per mode. */
function resolve(path: string, platform: TokenPlatform, mode: ColorMode): string | undefined {
  const [group = '', ...rest] = path.split('.')
  const key = rest.join('.')
  const candidates =
    group === 'color'
      ? [`platform.${platform}.color.${mode}.${key}`, `color.${mode}.${key}`]
      : [`platform.${platform}.${path}`, path]
  return candidates.map((candidate) => tokenValue(lookup(candidate))).find(isDefined)
}

function cssBlock(selector: string, platform: TokenPlatform, mode: ColorMode): string {
  const declarations = Object.entries(MAP).flatMap(([path, variables]) => {
    const value = resolve(path, platform, mode)
    return value === undefined ? [] : variables.map((name) => `${name}: ${value};`)
  })
  return `${selector} { ${declarations.join(' ')} }`
}

/** `html.ios` / `html.ios.dark` outrank Framework7's `.ios` / `.ios.dark` defaults. */
const tokensCss = (): string =>
  [
    cssBlock('html.ios', 'ios', 'light'),
    cssBlock('html.ios.dark', 'ios', 'dark'),
    cssBlock('html.md', 'android', 'light'),
    cssBlock('html.md.dark', 'android', 'dark'),
  ].join('\n')

/** True when the brand primary or at least one mapped token has a value. */
export const hasTokens = (): boolean =>
  tokenValue(lookup('brand.primary')) !== undefined ||
  PLATFORMS.some((platform) =>
    MODES.some((mode) =>
      Object.keys(MAP).some((path) => resolve(path, platform, mode) !== undefined),
    ),
  )

/**
 * The brand primary goes through Framework7's `colors` param: on Android it generates the full
 * Material You tonal palette from it, on iOS it sets the tint color.
 */
export function brandColors(): { primary: string } | undefined {
  const primary = tokenValue(lookup('brand.primary'))
  return primary === undefined ? undefined : { primary }
}

/** Injects the token CSS after Framework7's own CSS. */
export function applyTokens(): void {
  const style = document.createElement('style')
  style.id = 'design-tokens'
  style.textContent = tokensCss()
  document.head.append(style)
}
