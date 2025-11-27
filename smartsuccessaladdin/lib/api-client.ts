"use client"

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000"

type FetchOptions = RequestInit & { token?: string }

export async function apiFetch<T>(path: string, options: FetchOptions = {}): Promise<T> {
  const { token, headers, ...rest } = options
  const finalHeaders: HeadersInit = {
    Accept: "application/json",
    ...(rest.body instanceof FormData
      ? {}
      : rest.body instanceof URLSearchParams
        ? { "Content-Type": "application/x-www-form-urlencoded" }
        : { "Content-Type": "application/json" }),
    ...headers,
  }
  if (token) finalHeaders.Authorization = `Bearer ${token}`

  const response = await fetch(`${API_BASE_URL}/${path}`, {
    ...rest,
    headers: finalHeaders,
    cache: "no-store",
  })
  const isJson = response.headers.get("content-type")?.includes("application/json")
  const payload = isJson ? await response.json() : await response.text()
  if (!response.ok) {
    const message = typeof payload === "string" ? payload : payload?.detail || "API error"
    throw new Error(message)
  }
  return payload as T
}

export const apiUrl = API_BASE_URL
