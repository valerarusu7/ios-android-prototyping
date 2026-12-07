// Entries listed in the viewer picker and on the phone's Examples / Working prototypes pages.
// DEMOS comes from the Framework7 MCP (`list-demos`, framework: react).
import { EXAMPLE_FLOWS } from '../examples/registry.ts'
import type { Flow } from '../flows/define-flow.ts'
import { PROTOTYPES } from '../prototypes/registry.ts'

/** A single-stack flow is listed by its first screen; a tabbed flow by its key. */
const flowEntry = (flow: Flow): CatalogEntry =>
  flow.tabs.length > 0
    ? { slug: flow.key, name: flow.name, opensTabbedApp: true }
    : { slug: flow.startUrl.slice(1, -1), name: flow.name }

export interface CatalogEntry {
  /** Route path without the surrounding slashes (also the viewer's `screen` value). */
  readonly slug: string
  readonly name: string
  /** A tabbed flow: opened through the viewer, which switches both phones to the tab layout. */
  readonly opensTabbedApp?: boolean
}

export const EXAMPLE_SCREENS: readonly CatalogEntry[] = EXAMPLE_FLOWS.map(flowEntry)

export const PROTOTYPE_SCREENS: readonly CatalogEntry[] = PROTOTYPES.map(flowEntry)

export const DEMOS: readonly CatalogEntry[] = [
  { slug: 'accordion', name: 'Accordion' },
  { slug: 'action-sheet', name: 'Action Sheet' },
  { slug: 'area-chart', name: 'Area Chart' },
  { slug: 'autocomplete', name: 'Autocomplete' },
  { slug: 'badge', name: 'Badge' },
  { slug: 'breadcrumbs', name: 'Breadcrumbs' },
  { slug: 'buttons', name: 'Buttons' },
  { slug: 'calendar', name: 'Calendar' },
  { slug: 'calendar-page', name: 'Calendar Page' },
  { slug: 'cards', name: 'Cards' },
  { slug: 'cards-expandable', name: 'Cards Expandable' },
  { slug: 'checkbox', name: 'Checkbox' },
  { slug: 'chips', name: 'Chips' },
  { slug: 'color-picker', name: 'Color Picker' },
  { slug: 'color-themes', name: 'Color Themes' },
  { slug: 'contacts-list', name: 'Contacts List' },
  { slug: 'content-block', name: 'Content Block' },
  { slug: 'data-table', name: 'Data Table' },
  { slug: 'dialog', name: 'Dialog' },
  { slug: 'fab', name: 'Fab' },
  { slug: 'fab-morph', name: 'Fab Morph' },
  { slug: 'form-storage', name: 'Form Storage' },
  { slug: 'gauge', name: 'Gauge' },
  { slug: 'grid', name: 'Grid' },
  { slug: 'icons', name: 'Icons' },
  { slug: 'infinite-scroll', name: 'Infinite Scroll' },
  { slug: 'inputs', name: 'Inputs' },
  { slug: 'list', name: 'List' },
  { slug: 'list-button', name: 'List Button' },
  { slug: 'list-index', name: 'List Index' },
  { slug: 'login-screen', name: 'Login Screen' },
  { slug: 'master-detail', name: 'Master Detail' },
  { slug: 'menu-list', name: 'Menu List' },
  { slug: 'messages', name: 'Messages' },
  { slug: 'navbar', name: 'Navbar' },
  { slug: 'navbar-hide-scroll', name: 'Navbar Hide Scroll' },
  { slug: 'notifications', name: 'Notifications' },
  { slug: 'page-transitions', name: 'Page Transitions' },
  { slug: 'panel', name: 'Panel' },
  { slug: 'photo-browser', name: 'Photo Browser' },
  { slug: 'picker', name: 'Picker' },
  { slug: 'pie-chart', name: 'Pie Chart' },
  { slug: 'popover', name: 'Popover' },
  { slug: 'popup', name: 'Popup' },
  { slug: 'preloader', name: 'Preloader' },
  { slug: 'progressbar', name: 'Progressbar' },
  { slug: 'pull-to-refresh', name: 'Pull To Refresh' },
  { slug: 'radio', name: 'Radio' },
  { slug: 'range', name: 'Range' },
  { slug: 'routable-modals', name: 'Routable Modals' },
  { slug: 'searchbar', name: 'Searchbar' },
  { slug: 'searchbar-expandable', name: 'Searchbar Expandable' },
  { slug: 'segmented', name: 'Segmented' },
  { slug: 'sheet-modal', name: 'Sheet Modal' },
  { slug: 'skeleton', name: 'Skeleton' },
  { slug: 'smart-select', name: 'Smart Select' },
  { slug: 'sortable', name: 'Sortable' },
  { slug: 'stepper', name: 'Stepper' },
  { slug: 'store', name: 'Store' },
  { slug: 'subnavbar', name: 'Subnavbar' },
  { slug: 'subnavbar-title', name: 'Subnavbar Title' },
  { slug: 'swipeout', name: 'Swipeout' },
  { slug: 'swiper', name: 'Swiper' },
  { slug: 'swiper-3d-coverflow', name: 'Swiper 3d Coverflow' },
  { slug: 'swiper-3d-cube', name: 'Swiper 3d Cube' },
  { slug: 'swiper-3d-flip', name: 'Swiper 3d Flip' },
  { slug: 'swiper-fade', name: 'Swiper Fade' },
  { slug: 'swiper-gallery', name: 'Swiper Gallery' },
  { slug: 'swiper-horizontal', name: 'Swiper Horizontal' },
  { slug: 'swiper-lazy', name: 'Swiper Lazy' },
  { slug: 'swiper-loop', name: 'Swiper Loop' },
  { slug: 'swiper-multiple', name: 'Swiper Multiple' },
  { slug: 'swiper-nested', name: 'Swiper Nested' },
  { slug: 'swiper-pagination-fraction', name: 'Swiper Pagination Fraction' },
  { slug: 'swiper-pagination-progress', name: 'Swiper Pagination Progress' },
  { slug: 'swiper-parallax', name: 'Swiper Parallax' },
  { slug: 'swiper-scrollbar', name: 'Swiper Scrollbar' },
  { slug: 'swiper-space-between', name: 'Swiper Space Between' },
  { slug: 'swiper-vertical', name: 'Swiper Vertical' },
  { slug: 'swiper-zoom', name: 'Swiper Zoom' },
  { slug: 'tabbar', name: 'Tabbar' },
  { slug: 'tabbar-icons', name: 'Tabbar Icons' },
  { slug: 'tabbar-scrollable', name: 'Tabbar Scrollable' },
  { slug: 'tabs', name: 'Tabs' },
  { slug: 'tabs-animated', name: 'Tabs Animated' },
  { slug: 'tabs-routable', name: 'Tabs Routable' },
  { slug: 'tabs-static', name: 'Tabs Static' },
  { slug: 'tabs-swipeable', name: 'Tabs Swipeable' },
  { slug: 'text-editor', name: 'Text Editor' },
  { slug: 'timeline', name: 'Timeline' },
  { slug: 'toast', name: 'Toast' },
  { slug: 'toggle', name: 'Toggle' },
  { slug: 'toolbar-hide-scroll', name: 'Toolbar Hide Scroll' },
  { slug: 'toolbar-tabbar', name: 'Toolbar Tabbar' },
  { slug: 'tooltip', name: 'Tooltip' },
  { slug: 'treeview', name: 'Treeview' },
  { slug: 'virtual-list', name: 'Virtual List' },
]
