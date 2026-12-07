// Registers the "Tabbed app" example: three tabs, each its own navigation stack.
import { defineTabbedFlow } from '../../flows/define-flow.ts'
import { TABBED_APP } from './paths.ts'

export const tabbedApp = defineTabbedFlow(
  'Tabbed app (multi-tab example)',
  TABBED_APP,
  {
    home: () => import('./Home.tsx').then((module) => module.Home),
    search: () => import('./Search.tsx').then((module) => module.Search),
    profile: () => import('./Profile.tsx').then((module) => module.Profile),
    item: () => import('./Item.tsx').then((module) => module.Item),
  },
  [
    { root: 'home', label: 'Home', iconIos: 'f7:house_fill', iconMd: 'material:home' },
    { root: 'search', label: 'Search', iconIos: 'f7:search', iconMd: 'material:search' },
    {
      root: 'profile',
      label: 'Profile',
      iconIos: 'f7:person_crop_circle_fill',
      iconMd: 'material:person',
    },
  ],
)
