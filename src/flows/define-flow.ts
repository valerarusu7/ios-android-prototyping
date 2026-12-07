// A flow is a multi-screen prototype: named screens, each a stock Framework7 page with its own URL
// (/<section>/<slug>/<screen>/). Screens link to each other through the flow's typed `paths`, so a
// broken link fails type-checking instead of landing on "Not found".
// A tabbed flow also declares a tab bar: each tab is its own navigation stack (a Framework7 View).

type FlowSection = 'prototypes' | 'examples'

/** Lazily loads one screen: resolves to the screen's page component (a named export). */
type ScreenLoader = () => Promise<unknown>

/** A module whose default export is the screen component (what React.lazy expects). */
interface ScreenModule {
  readonly default: unknown
}

interface FlowScreen {
  readonly url: string
  /**
   * Resolves to `{ default: Component }`. Framework7 loads a View's first page with React.lazy,
   * which needs a module with a default export; other navigation accepts the same shape.
   */
  readonly load: () => Promise<ScreenModule>
}

/** One tab of a tabbed flow: its root screen and its tab bar item. */
interface TabSpec<ScreenId extends string> {
  readonly root: ScreenId
  readonly label: string
  /** F7 Icons name for iOS, e.g. `f7:house_fill`. */
  readonly iconIos: string
  /** Material Icons name for Android, e.g. `material:home`. */
  readonly iconMd: string
}

export interface FlowPaths<ScreenId extends string> {
  readonly section: FlowSection
  readonly slug: string
  /** The first screen; the catalog pages and the viewer picker open the flow here. */
  readonly start: ScreenId
  readonly url: (screen: ScreenId) => string
}

export interface FlowTab {
  /** DOM id of the tab's View, e.g. `tab-home`. */
  readonly id: string
  /** URL of the tab's root screen. */
  readonly url: string
  readonly label: string
  readonly iconIos: string
  readonly iconMd: string
}

export interface Flow {
  /** `<section>/<slug>`: how the viewer opens a tabbed flow. */
  readonly key: string
  readonly name: string
  readonly startUrl: string
  readonly screens: readonly FlowScreen[]
  /** Empty for a single-stack flow. */
  readonly tabs: readonly FlowTab[]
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

/** Registers a single-stack flow: one lazy loader per screen. A missing screen is a type error. */
export function defineFlow<ScreenId extends string>(
  name: string,
  paths: FlowPaths<ScreenId>,
  loaders: Readonly<Record<ScreenId, ScreenLoader>>,
): Flow {
  const ids: ScreenId[] = Object.keys(loaders).filter((key): key is ScreenId => key in loaders)
  return {
    key: `${paths.section}/${paths.slug}`,
    name,
    startUrl: paths.url(paths.start),
    screens: ids.map((id) => ({
      url: paths.url(id),
      load: (): Promise<ScreenModule> =>
        loaders[id]().then((component): ScreenModule => ({ default: component })),
    })),
    tabs: [],
  }
}

/**
 * Registers a tabbed flow (an app with a tab bar). Each tab is a separate navigation stack that
 * starts at its root screen; any screen can be pushed onto any tab's stack. Needs 2+ tabs.
 */
export function defineTabbedFlow<ScreenId extends string>(
  name: string,
  paths: FlowPaths<ScreenId>,
  loaders: Readonly<Record<ScreenId, ScreenLoader>>,
  tabs: readonly [TabSpec<ScreenId>, TabSpec<ScreenId>, ...TabSpec<ScreenId>[]],
): Flow {
  return {
    ...defineFlow(name, paths, loaders),
    tabs: tabs.map((tab) => ({
      id: `tab-${tab.root}`,
      url: paths.url(tab.root),
      label: tab.label,
      iconIos: tab.iconIos,
      iconMd: tab.iconMd,
    })),
  }
}
