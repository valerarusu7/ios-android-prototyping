# iOS | Android prototyping

Same screen side by side as iOS and Android: Framework7 v9 + React 19 + Vite 8, strict TypeScript.
**pnpm only** (never npm/yarn/npx; use `pnpm exec`/`pnpm dlx`). `pnpm dev` usually already runs on :5173.

## Design source of truth

1. **Tokens win where set.** `src/tokens/design-tokens.json` (DTCG) is applied through
   `src/tokens/f7-theme.ts`. Only tokens that have a value apply. It's empty for now.
2. **Everything else follows the platform guidelines** (iOS = Apple HIG, Android = Material 3) through
   Framework7's stock `ios`/`md` themes. Use the `platform-guidelines` skill to read the official pages.
3. Never change a platform default without a token behind it.

## Building screens

- **Native components only.** When asked to design or build anything, use only stock `framework7-react`
  components and props. Diverge only when no Framework7 component can do it, and then **stop and ask**:
  never create a custom component, wrapper, inline style or custom CSS without the user's agreement.
- Write each screen once. Platform differences: `iconIos`/`iconMd`, `dividersIos`/`dividersMd`,
  `outlineIos`/`outlineMd`, `insetIos`/`insetMd`; `theme.ios`/`theme.md` only when a whole pattern differs.
- New prototype = a flow of screens in `src/prototypes/<name>/` (`paths.ts`, `flow.ts`, one `.tsx` per screen),
  added to `src/prototypes/registry.ts`. Copy `src/examples/account-settings/`; link only via `PATHS.url()`.
  Tab bar app (one stack per tab): `defineTabbedFlow`, as in `src/examples/tabbed-app/`. No hand-made tab bars.
- Examples (`src/examples/`, unmodified `src/f7/demos/`) are reference only. Custom UI: viewer only.

## Quality gate (no slop)

- `pnpm check` must pass before you call anything done: Biome with **zero** diagnostics of any
  severity, `tsc -b`, knip (no unused files/exports/deps), `vite build` (warnings fail).
- Fix the code, not the gate: no `biome-ignore`, `@ts-expect-error`, `as` casts (except `as const`), `!`,
  `any`, or rule changes in `biome.jsonc`/`tsconfig` without asking first. `pnpm fix` formats.
- **No new libraries without the user's approval**, and only if stock Framework7/React can't do it. Then `pnpm add` (don't bypass the 24h release-age policy).

## MCP servers

`.mcp.json`: `framework7` for APIs, theme CSS vars and demo source (router route options: read
`node_modules/framework7/modules/router/`); `figma` for designs and variables (sign in via `/mcp`).

## Tokens: known limits

- Primary/status colours go through the App `colors` param; Android Material-tones them
  (exact hex: set `--f7-md-*`). Disabled = 55% opacity, no colour var. Hover doesn't apply.
- Design-system type sizes lack iOS sizes (17/13/15/34): apply type tokens on Android only by default.
- Import tokens from the source export (Figma Variables via the `figma` MCP, or JSON), not pasted text.

## Checks

- Each phone is an iframe (one F7 theme per document): `/?f7=ios|md&screen=<slug>&dark=0|1&tokens=0|1`.
- Verify both phones (light, dark, tokens off) and their consoles. It's a web approximation of native UI.
