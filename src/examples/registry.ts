// Example flows shown on the phone's Examples page (reference for building working prototypes).
import type { Flow } from '../flows/define-flow.ts'
import { accountSettings } from './account-settings/flow.ts'

export const EXAMPLE_FLOWS: readonly Flow[] = [accountSettings]
