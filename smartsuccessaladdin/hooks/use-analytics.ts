"use client"

import useSWR from "swr"
import { apiFetch } from "@/lib/api-client"
import { useAuth } from "./use-auth"

export type HistoryPoint = { date: string; value: number }
export type PortfolioHistory = { portfolio_id: number; points: HistoryPoint[] }

export type RiskPoint = { date: string; volatility: number; drawdown: number; var: number }
export type RiskOverview = {
  portfolio_id: number
  volatility_annualized: number
  sharpe_ratio: number
  sortino_ratio: number
  max_drawdown: number
  parametric_var: number
  historical_var: number
  current_value: number
  daily: RiskPoint[]
}

export type TransactionItem = {
  id: string
  date: string
  type: string
  symbol: string
  quantity: number
  price: number
  total: number
  fees: number
}

export type MacroKPI = {
  name: string
  value: number
  change_percent: number
  trend: string
  description?: string
}

export type AlertItem = { type: string; title: string; message: string }
export type CorrelationItem = { pair: string; correlation: number }

const refreshSlow = 30_000
const refreshFast = 10_000

export function usePortfolioHistory(portfolioId?: number) {
  const { token } = useAuth()
  const shouldFetch = Boolean(token && portfolioId)
  const fetcher = () => apiFetch<PortfolioHistory>(`analytics/portfolio/${portfolioId}/history`, { token })
  const { data, error, isLoading, mutate } = useSWR(
    shouldFetch ? ["history", portfolioId, token] : null,
    fetcher,
    { refreshInterval: refreshFast, revalidateOnFocus: true },
  )
  return { history: data, error, isLoading, mutate }
}

export function usePortfolioRisk(portfolioId?: number) {
  const { token } = useAuth()
  const shouldFetch = Boolean(token && portfolioId)
  const fetcher = () => apiFetch<RiskOverview>(`analytics/portfolio/${portfolioId}/risk`, { token })
  const { data, error, isLoading, mutate } = useSWR(
    shouldFetch ? ["risk", portfolioId, token] : null,
    fetcher,
    { refreshInterval: refreshFast, revalidateOnFocus: true },
  )
  return { risk: data, error, isLoading, mutate }
}

export function usePortfolioTransactions(portfolioId?: number) {
  const { token } = useAuth()
  const shouldFetch = Boolean(token && portfolioId)
  const fetcher = () => apiFetch<TransactionItem[]>(`analytics/portfolio/${portfolioId}/transactions`, { token })
  const { data, error, isLoading } = useSWR(
    shouldFetch ? ["transactions", portfolioId, token] : null,
    fetcher,
    { refreshInterval: refreshSlow, revalidateOnFocus: true },
  )
  return { transactions: data || [], error, isLoading }
}

export function useMacroKpis() {
  const fetcher = () => apiFetch<MacroKPI[]>("analytics/macro")
  const { data, error, isLoading } = useSWR(["macro"], fetcher, {
    refreshInterval: refreshSlow,
    revalidateOnFocus: true,
  })
  return { macro: data || [], error, isLoading }
}

export function useAlerts(portfolioId?: number) {
  const { token } = useAuth()
  const shouldFetch = Boolean(token && portfolioId)
  const fetcher = () => apiFetch<AlertItem[]>(`analytics/alerts?portfolio_id=${portfolioId}`, { token })
  const { data, error, isLoading } = useSWR(
    shouldFetch ? ["alerts", portfolioId, token] : null,
    fetcher,
    { refreshInterval: refreshSlow, revalidateOnFocus: true },
  )
  return { alerts: data || [], error, isLoading }
}

export function useCorrelations(symbols: string[]) {
  const unique = Array.from(new Set(symbols.filter(Boolean).map((s) => s.toUpperCase())))
  const shouldFetch = unique.length > 1
  const fetcher = () => apiFetch<CorrelationItem[]>(`analytics/correlations?symbols=${unique.join(",")}`)
  const { data, error, isLoading } = useSWR(
    shouldFetch ? ["correlations", unique.sort().join(",")] : null,
    fetcher,
    { refreshInterval: refreshFast, revalidateOnFocus: true },
  )
  return { correlations: data || [], error, isLoading }
}
