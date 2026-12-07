// Screens of the "Account settings" example flow. Screens import this to link to each other.
import { flowPaths } from '../../flows/define-flow.ts'

export const ACCOUNT_SETTINGS = flowPaths('examples', 'account-settings', [
  'settings',
  'edit-profile',
])
