"use client"

import useSWR from "swr"
import { apiFetch } from "@/lib/api-client"
import { useAuth } from "./use-auth"

export type Holding = {
  id: number
  symbol: string
  quantity: number
  average_price: number
  created_at: string
}

export type Portfolio = {
  id: number
  name: string
  description?: string | null
  owner_id: number
  created_at: string
  holdings: Holding[]
}

type CreatePortfolioPayload = {
  name: string
  description?: string
  holdings?: Array<{ symbol: string; quantity: number; average_price: number }>
}

type HoldingPayload = {
  symbol: string
  quantity: number
  average_price: number
}

export function usePortfolios() {
  const { token } = useAuth()
  const fetcher = () => apiFetch<Portfolio[]>("portfolios", { token })

  const { data, error, isLoading, mutate, isValidating } = useSWR(token ? ["portfolios", token] : null, fetcher, {
    refreshInterval: 5000,
    revalidateOnFocus: true,
  })

  const createPortfolio = async (payload: CreatePortfolioPayload) => {
    const portfolio = await apiFetch<Portfolio>("portfolios", {
      method: "POST",
      body: JSON.stringify(payload),
      token,
    })
    await mutate()
    return portfolio
  }

  const ensureDefaultPortfolio = async () => {
    if (data && data.length > 0) return data[0]
    return createPortfolio({ name: "Portefeuille principal", description: "Créé automatiquement" })
  }

  const addHolding = async (portfolioId: number, payload: HoldingPayload) => {
    await apiFetch<Portfolio>(`portfolios/${portfolioId}/holdings`, {
      method: "POST",
      body: JSON.stringify(payload),
      token,
    })
    await mutate()
  }

  const updateHolding = async (portfolioId: number, holdingId: number, payload: Partial<HoldingPayload>) => {
    await apiFetch<Portfolio>(`portfolios/${portfolioId}/holdings/${holdingId}`, {
      method: "PATCH",
      body: JSON.stringify(payload),
      token,
    })
    await mutate()
  }

  const deleteHolding = async (portfolioId: number, holdingId: number) => {
    await apiFetch<Portfolio>(`portfolios/${portfolioId}/holdings/${holdingId}`, {
      method: "DELETE",
      token,
    })
    await mutate()
  }

  return {
    portfolios: data || [],
    isLoading,
    error,
    isValidating,
    mutate,
    createPortfolio,
    ensureDefaultPortfolio,
    addHolding,
    updateHolding,
    deleteHolding,
  }
}
