// App store the official "store" demo expects. Same shape as the official core demo
// (Framework7 MCP get-demo store/core), with the getter/action names the React demo uses.
import { createStore } from 'framework7/lite-bundle'

interface UsersState {
  loading: boolean
  /** Undefined until loaded: the demo shows its "Load Users" button first. */
  users: readonly string[] | undefined
}

interface StoreContext {
  readonly state: UsersState
}

const LOAD_DELAY_MS = 3000
const DEMO_USERS = ['User 1', 'User 2', 'User 3', 'User 4', 'User 5'] as const

const initialState: UsersState = { loading: false, users: undefined }

export const store = createStore({
  state: initialState,
  actions: {
    loadUsers({ state }: StoreContext): void {
      state.loading = true
      setTimeout(() => {
        state.users = DEMO_USERS
        state.loading = false
      }, LOAD_DELAY_MS)
    },
  },
  getters: {
    usersLoading: ({ state }: StoreContext): boolean => state.loading,
    users: ({ state }: StoreContext): readonly string[] | undefined => state.users,
  },
})
