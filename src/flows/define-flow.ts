// A flow is a multi-screen prototype: named screens, each a stock Framework7 page with its own URL
// (/<section>/<slug>/<screen>/). Screens link to each other through the flow's typed `paths`, so a
// broken link fails type-checking instead of landing on "Not found".

type FlowSection = 'prototypes' | 'examples'

/** Lazily loads one screen: resolves to the screen's page component (a named export). */
type ScreenLoader = () => Promise<unknown>

interface FlowScreen {
  readonly url: string
  readonly load: ScreenLoader
}

export interface FlowPaths<ScreenId extends string> {
  readonly section: FlowSection
  readonly slug: string
  /** The first screen; the catalog pages and the viewer picker open the flow here. */
  readonly start: ScreenId
  readonly url: (screen: ScreenId) => string
}

export interface Flow {
  readonly name: string
  readonly startUrl: string
  readonly screens: readonly FlowScreen[]
}

/** Declares a flow's screens and URLs. Keep it in its own file so screens can import it for links. */
export function flowPaths<const ScreenIds extends readonly [string, ...string[]]>(
  section: FlowSection,
  slug: string,
  screens: ScreenIds,
): FlowPaths<ScreenIds[number]> {
  return {
    section,
    slug,
    start: screens[0],
    url: (screen) => `/${section}/${slug}/${screen}/`,
  }
}

/** Registers a flow: one lazy loader per screen. A missing or unknown screen is a type error. */
export function defineFlow<ScreenId extends string>(
  name: string,
  paths: FlowPaths<ScreenId>,
  loaders: Readonly<Record<ScreenId, ScreenLoader>>,
): Flow {
  const ids: ScreenId[] = Object.keys(loaders).filter((key): key is ScreenId => key in loaders)
  return {
    name,
    startUrl: paths.url(paths.start),
    screens: ids.map((id) => ({ url: paths.url(id), load: loaders[id] })),
  }
}
