// Working prototypes, listed on the phone's "Working prototypes" page and in the viewer picker.
// Each prototype is a flow of screens in its own folder, built only from stock framework7-react
// components. Copy the structure of src/examples/account-settings/:
//   paths.ts  -> flowPaths('prototypes', '<slug>', ['first-screen', 'next-screen', ...])
//   flow.ts   -> defineFlow('<Name>', PATHS, { 'first-screen': () => import(...).then((m) => m.X), ... })
//   *.tsx     -> one page component per screen; link with PATHS.url('next-screen')
// For an app with a tab bar (one navigation stack per tab) use defineTabbedFlow instead, as in
// src/examples/tabbed-app/flow.ts. Then add the flow below.
import type { Flow } from '../flows/define-flow.ts'

export const PROTOTYPES: readonly Flow[] = []
