import { API_BASE_URL } from '../utils/constants'
import { getAuthorizationHeader } from '../composables/useAuth'
import type { Business, Category, Id } from '../types/business'

class ApiError extends Error {
  status: number

  constructor(message: string, status: number) {
    super(message)
    this.name = 'ApiError'
    this.status = status
  }
}

const fetchJson = async <T>(url: string): Promise<T> => {
  const authHeader = getAuthorizationHeader()
  const headers: Record<string, string> = {
    'X-Tenant-ID': '1'
  }

  if (authHeader) {
    headers.Authorization = authHeader
  }

  const response = await fetch(url, {
    headers
  })

  if (!response.ok) {
    throw new ApiError(`HTTP error! status: ${response.status}`, response.status)
  }

  return response.json() as Promise<T>
}

export const fetchCategories = async (): Promise<Category[]> =>
  fetchJson<Category[]>(`http://kitrofresh.localhost:8080/api/v1/category`)

export const fetchBusinesses = async (): Promise<Business[]> =>
  fetchJson<Business[]>(`${API_BASE_URL}/business`)

export const fetchBusinessById = async (id: Id): Promise<Business> =>
  fetchJson<Business>(`${API_BASE_URL}/business/${id}`)
