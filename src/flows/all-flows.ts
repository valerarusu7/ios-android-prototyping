// Every registered flow: example flows and working prototypes.
import { EXAMPLE_FLOWS } from '../examples/registry.ts'
import { PROTOTYPES } from '../prototypes/registry.ts'
import type { Flow } from './define-flow.ts'

export const ALL_FLOWS: readonly Flow[] = [...EXAMPLE_FLOWS, ...PROTOTYPES]

/** The tabbed flow opened by the viewer's `screen` value (`<section>/<slug>`), if it is one. */
export const findTabbedFlow = (screen: string): Flow | undefined =>
  ALL_FLOWS.find((flow) => flow.key === screen && flow.tabs.length > 0)
