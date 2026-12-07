// Router config for the phone app. Flow screens (working prototypes and example flows) live at
// /<section>/<flow>/<screen>/, every official demo gets /<slug>/, and the few demos that link to
// sub-routes get them wired the same way the Framework7 Kitchen Sink does.
import type { Router } from 'framework7/types'
import { EXAMPLE_FLOWS } from '../examples/registry.ts'
import type { Flow } from '../flows/define-flow.ts'
import { PROTOTYPES } from '../prototypes/registry.ts'
import { ExamplesPage, HomePage, NotFoundPage, PrototypesPage } from './system-pages.tsx'

type DemoLoader = () => Promise<unknown>

const DEMO_PREFIX = './demos/'
const DEMO_SUFFIX = '.jsx'
const demos: Readonly<Record<string, DemoLoader>> = import.meta.glob('./demos/*.jsx')

function demo(slug: string): DemoLoader {
  const load = demos[`${DEMO_PREFIX}${slug}${DEMO_SUFFIX}`]
  if (load === undefined) {
    throw new Error(`Unknown Framework7 demo: ${slug}`)
  }
  return load
}

/** Demos that are only reachable from their parent demo, wired up in SUB_ROUTED below. */
const SUB_ROUTED_SLUGS = new Set(['master-detail-master', 'master-detail-detail'])

const slugs = Object.keys(demos)
  .map((path) => path.slice(DEMO_PREFIX.length, -DEMO_SUFFIX.length))
  .filter((slug) => !SUB_ROUTED_SLUGS.has(slug))

const flowRoutes = (flows: readonly Flow[]): Router.RouteParameters[] =>
  flows.flatMap((flow) =>
    flow.screens.map((screen) => ({ path: screen.url, asyncComponent: screen.load })),
  )

const ROUTABLE_TABS = ['tab1', 'tab2', 'tab3'] as const

const SUB_ROUTED: Router.RouteParameters[] = [
  {
    path: '/master-detail/',
    asyncComponent: demo('master-detail-master'),
    master: true,
    detailRoutes: [{ path: '/master-detail/:id/', asyncComponent: demo('master-detail-detail') }],
  },
  {
    path: '/routable-modals/',
    asyncComponent: demo('routable-modals'),
    routes: [
      { path: 'popup/', popup: { asyncComponent: demo('routable-popup') } },
      { path: 'actions/', actions: { asyncComponent: demo('routable-actions') } },
    ],
  },
  {
    path: '/tabs-routable/',
    asyncComponent: demo('tabs-routable'),
    // The first tab is the demo's own URL; the others are sub-paths.
    tabs: ROUTABLE_TABS.map((id, index) => ({
      path: index === 0 ? '/' : `/${id}/`,
      id,
      content: `<div class="block"><p>Content of ${id}</p></div>`,
    })),
  },
  { path: '/page-transitions/:effect/', asyncComponent: demo('page-transitions-effect') },
]

export const routes: Router.RouteParameters[] = [
  { path: '/', component: HomePage },
  { path: '/prototypes/', component: PrototypesPage },
  ...flowRoutes(PROTOTYPES),
  { path: '/examples/', component: ExamplesPage },
  ...flowRoutes(EXAMPLE_FLOWS),
  ...SUB_ROUTED,
  ...slugs.map((slug) => ({ path: `/${slug}/`, asyncComponent: demo(slug) })),
  { path: '(.*)', component: NotFoundPage },
]
