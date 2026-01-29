import { defineStore } from 'pinia'

export type UserRole = 'ADMIN' | 'USER'

export type SessionUser = {
  id?: string
  name?: string | null
  email?: string | null
  image?: string | null
  role?: UserRole
}

export const useUserStore = defineStore('user', {
  state: () => ({
    user: null as SessionUser | null,
    hydratedFromSession: false
  }),
  getters: {
    isAuthenticated: state => Boolean(state.user?.id || state.user?.email),
    isAdmin: state => state.user?.role === 'ADMIN'
  },
  actions: {
    setFromSessionUser(sessionUser: unknown) {
      const u = (sessionUser ?? null) as SessionUser | null
      this.user = u
      this.hydratedFromSession = true
    },
    clear() {
      this.user = null
      this.hydratedFromSession = true
    }
  }
})
