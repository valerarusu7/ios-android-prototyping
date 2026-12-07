// Screens of the "Tabbed app" example flow. Screens import this to link to each other.
import { flowPaths } from '../../flows/define-flow.ts'

export const TABBED_APP = flowPaths('examples', 'tabbed-app', ['home', 'search', 'profile', 'item'])
