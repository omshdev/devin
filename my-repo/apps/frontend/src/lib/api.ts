const API_BASE = (import.meta.env.VITE_API_BASE_URL as string | undefined)?.replace(/\/$/, '')

export async function apiRequest<T>(path: string, init: RequestInit = {}): Promise<T> {
  if (!API_BASE) throw new Error('VITE_API_BASE_URL is not configured.')
  const response = await fetch(`${API_BASE}${path}`, {
    ...init,
    headers: { 'Content-Type': 'application/json', ...init.headers },
  })
  if (!response.ok) {
    const message = await response.text().catch(() => '')
    throw new Error(message || `API request failed (${response.status})`)
  }
  return response.json() as Promise<T>
}
