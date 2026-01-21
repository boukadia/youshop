"use client"

import { create } from "zustand"
import { persist } from "zustand/middleware"

type User = {
  id: string
  email: string
  name: string
  role: "USER" | "ADMIN"
}

type AuthState = {
  user: User | null
  token: string | null
  login: (user: User, token: string) => void
  logout: () => void
  isAuthenticated: () => boolean
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      login: (user, token) => set({ user, token }),
      logout: () => set({ user: null, token: null }),
      isAuthenticated: () => !!get().token && !!get().user,
    }),
    { name: "youshop-auth" }
  )
)
