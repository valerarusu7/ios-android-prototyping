// Registers the "Account settings" example flow: one lazy loader per screen.
import { defineFlow } from '../../flows/define-flow.ts'
import { ACCOUNT_SETTINGS } from './paths.ts'

export const accountSettings = defineFlow(
  'Account settings (multi-screen example)',
  ACCOUNT_SETTINGS,
  {
    settings: () => import('./Settings.tsx').then((module) => module.Settings),
    'edit-profile': () => import('./EditProfile.tsx').then((module) => module.EditProfile),
  },
)
