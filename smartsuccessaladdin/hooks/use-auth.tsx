"use client"

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react"
import useSWR from "swr"
import { apiFetch } from "@/lib/api-client"

type User = {
  id: number
  email: string
  is_active: boolean
  created_at: string
}

type TokenResponse = {
  access_token: string
  token_type: string
}

type AuthContextValue = {
  user: User | null
  token: string | null
  isLoadingUser: boolean
  isReady: boolean
  login: (email: string, password: string) => Promise<void>
  signup: (email: string, password: string) => Promise<void>
  logout: () => void
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined)
const STORAGE_KEY = "atlaspro.token"

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [token, setToken] = useState<string | null>(null)
  const [isReady, setIsReady] = useState(false)

  useEffect(() => {
    const saved = typeof window !== "undefined" ? localStorage.getItem(STORAGE_KEY) : null
    if (saved) setToken(saved)
    setIsReady(true)
  }, [])

  const { data: user, isLoading: isLoadingUser, mutate } = useSWR<User>(
    token ? ["auth/me", token] : null,
    () => apiFetch<User>("auth/me", { token }).catch(() => null),
    { refreshInterval: 30_000, revalidateOnFocus: true },
  )

  const persistToken = useCallback((next: string | null) => {
    setToken(next)
    if (next) localStorage.setItem(STORAGE_KEY, next)
    else localStorage.removeItem(STORAGE_KEY)
  }, [])

  const login = useCallback(
    async (email: string, password: string) => {
      const body = new URLSearchParams()
      body.append("username", email)
      body.append("password", password)
      const res = await apiFetch<TokenResponse>("auth/login", { method: "POST", body })
      persistToken(res.access_token)
      await mutate()
    },
    [mutate, persistToken],
  )

  const signup = useCallback(
    async (email: string, password: string) => {
      await apiFetch<User>("auth/signup", {
        method: "POST",
        body: JSON.stringify({ email, password }),
      })
      await login(email, password)
    },
    [login],
  )

  const logout = useCallback(() => {
    persistToken(null)
    void mutate(null, false)
  }, [mutate, persistToken])

  const value = useMemo(
    () => ({ user: user ?? null, token, isLoadingUser, isReady, login, signup, logout }),
    [user, token, isLoadingUser, isReady, login, signup, logout],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error("useAuth must be used within AuthProvider")
  return ctx
}
