# iOS | Android side-by-side prototyping (Framework7 v9 + React + Vite)

`pnpm install && pnpm dev`, then open http://localhost:5173/ (pnpm only; npm/yarn are not used).
Requires **Node 24+**: pnpm refuses to run the scripts on an older Node (`devEngines` in `package.json`).

- Two phones of the same size (393×852 logical) that scale to fit the window. The page never scrolls.
- The left phone is the Framework7 **iOS** theme and the right phone is the **Material** (Android) theme.
  Both run the same app from the same code.
- **Sync navigation**: navigating in one phone, forward or back, does the same in the other.
- Home has two buttons: **Working prototypes** (`/prototypes/`, empty for now) and **Examples**
  (`/examples/`: example flows plus all official Framework7 component demos). The viewer's screen picker lists everything.

## Layout

| Path                                                                                                          | What                                                                                      |
| ------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| `src/f7/demos/`                                                                                               | 104 official Framework7 React demos, **unmodified**, pulled from the Framework7 MCP       |
| `src/f7/screens.tsx`                                                                                          | Prototype screens built only from stock Framework7 components (put your own screens here) |
| `src/f7/routes.ts`                                                                                            | Routes: every demo at `/<slug>/`, plus the Kitchen-Sink sub-routes some demos link to     |
| `src/f7/catalog.ts`                                                                                           | Screen list for the picker and the phone home page (demos from the MCP `list-demos` tool) |
| `src/f7/store.ts`                                                                                             | App store that the official `store` demo needs                                            |
| `src/f7/PhoneApp.tsx`, `phone-config.ts`, `navigation-sync.ts`                                                | The phone app (one theme per iframe) and the navigation-sync bridge                       |
| `src/CompareShell.tsx`, `ShellToolbar.tsx`, `DeviceStage.tsx`, `shell-settings.ts`, `use-navigation-relay.ts` | Viewer only: toolbar, phone frames, relay                                                 |
| `src/tokens/`                                                                                                 | Design tokens (`design-tokens.json`) and their mapping to Framework7 (`f7-theme.ts`)      |

## Adding a working prototype (multi-screen)

A prototype is a **flow**: named screens, each a stock Framework7 page with its own URL
(`/prototypes/<flow>/<screen>/`). Back, swipe-back and the iOS/Android navigation sync work as usual.
`src/examples/account-settings/` is the reference to copy.

1. `src/prototypes/<flow>/paths.ts` declares the screens; the first one is where the flow starts:
   `export const CHECKOUT = flowPaths('prototypes', 'checkout', ['cart', 'payment', 'done'])`
2. One `.tsx` per screen with a named-export page component, built from stock `framework7-react`
   components. Link between screens with the typed paths: `<Button href={CHECKOUT.url('payment')}>`.
   A misspelled screen is a type error.
3. `src/prototypes/<flow>/flow.ts` gives each screen a lazy loader (a missing screen is a type error):
   `defineFlow('Checkout', CHECKOUT, { cart: () => import('./Cart.tsx').then((m) => m.Cart), ... })`
4. Add the flow to `PROTOTYPES` in `src/prototypes/registry.ts`. It then appears on the Working
   prototypes page and in the viewer picker.
5. Run `pnpm check`.

Sheets, popups, dialogs and in-page tabs inside a screen are just stock components.

### Tab bar apps (one navigation stack per tab)

Use `defineTabbedFlow` instead of `defineFlow` and list the tabs (2 or more). Each tab is its own
Framework7 View, so it keeps its own back stack: switching tabs never loses your place, and any
screen can be pushed onto any tab. `src/examples/tabbed-app/` is the reference:

```ts
defineTabbedFlow('Shop', SHOP, { home: ..., search: ..., profile: ..., product: ... }, [
  { root: 'home', label: 'Home', iconIos: 'f7:house_fill', iconMd: 'material:home' },
  { root: 'search', label: 'Search', iconIos: 'f7:search', iconMd: 'material:search' },
])
```

Opening a tabbed flow switches both phones to the tab layout. Tab switches and navigation inside
each tab stay in sync. Leave it with the viewer's **Home** button or the Screen picker (a real tab
app has no "back to catalog").

## Design tokens

- **No tokens (current state):** stock platform styling. The iOS phone follows Apple's Human Interface
  Guidelines and the Android phone follows Material 3, as Framework7's themes implement them.
- **When tokens are added** to `src/tokens/design-tokens.json` (W3C Design Tokens / DTCG format), they are applied
  automatically on top. Only tokens that have a value are applied, and everything else keeps the platform default.
  The **Design tokens** toolbar checkbox turns them off to compare against stock.
- `src/tokens/f7-theme.ts` maps each semantic token to Framework7 CSS variables. To cover more tokens, extend `MAP`.
- See `CLAUDE.md` for the precedence rules and the known limitations of token mapping.

## Quality gate

`pnpm check` must pass before a change counts as finished. It runs:

| Step         | Tool                             | Strictness                                                                                                                                                                                 |
| ------------ | -------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `pnpm lint`  | Biome 2 (`biome.jsonc`)          | Every stable rule on (`preset: all`) plus type-aware nursery rules. **Any** diagnostic fails, info included (`scripts/biome-strict.ts`). Each rule that is off has a reason in the config. |
| `tsc -b`     | TypeScript 7 (`tsconfig.*.json`) | `strict` plus `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`, `noPropertyAccessFromIndexSignature`, unused locals/params, `verbatimModuleSyntax`, `erasableSyntaxOnly`           |
| `knip`       | knip (`knip.json`)               | No unused files, exports or dependencies                                                                                                                                                   |
| `vite build` | Vite 8 (`vite.config.ts`)        | Any build warning fails the build; strict ports                                                                                                                                            |

Other scripts: `pnpm fix` (Biome auto-fixes and formatting), `pnpm typecheck`, `pnpm build`, `pnpm preview`.
pnpm refuses package versions published less than 24 hours ago (`pnpm-workspace.yaml`).

## Platform guidelines skill

`.claude/skills/platform-guidelines/` is a Claude Code skill that loads when a screen is designed,
built or reviewed. It doesn't copy the guidelines into the repo: Apple's HIG is all rights reserved,
and copies go stale. Instead, it points the agent at the live official sources:

- **Apple HIG** as Markdown (`https://developer.apple.com/design/human-interface-guidelines/<page>.md`).
- **Material 3** spec pages, plus Google's Material Components docs in Markdown.
- The official **Figma kits** (Apple iOS 27 and Google's Material 3 Design Kit), read through the `figma` MCP.

`reference/decisions.md` maps each pattern to the iOS choice, the Android choice and the stock
Framework7 component. `reference/sources.md` indexes every official page; all its links were checked.

## MCP servers

The project's `.mcp.json` registers two official servers:

- `framework7` (`https://framework7.io/mcp`): component APIs (parameters, methods, events, CSS variables per theme) and official demo source.
- `figma` (`https://mcp.figma.com/mcp`): Figma designs, components and variables. It needs a Figma sign-in the first time (`/mcp` in Claude Code).

## Why iframes

Framework7 puts `ios`/`md` on `<html>` and keeps one global `f7` instance, so a page can
only show one theme.

## Known demo-content issues (not component issues)

- Some demos use `https://placeimg.com` images. That service is shut down, so those images don't load.
- The Kitchen Sink's `icon-f7` placeholder icons are styled by the Kitchen Sink's own CSS, so they show as empty space.

## Not native

These are web versions of the iOS and Material designs. They are not UIKit or Jetpack Compose
components. Real Liquid Glass refraction, SF Pro and Roboto font metrics, and native motion are approximations.
