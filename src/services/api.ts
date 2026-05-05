import { API_BASE_URL } from '../utils/constants'
import { getAuthorizationHeader } from '../composables/useAuth'
import type { Business, Category, CreateStorePayload, CreateStoreResponse, Id, SendInvitationPayload, SendInvitationResponse } from '../types/business'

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
  fetchJson<Category[]>(`localhost:8085/api/v1/category`)

export const fetchBusinesses = async (): Promise<Business[]> =>
  fetchJson<Business[]>(`${API_BASE_URL}/business`)

export const fetchBusinessById = async (id: Id): Promise<Business> =>
  fetchJson<Business>(`${API_BASE_URL}/business/${id}`)

export const createStore = async (
  tenantId: number,
  payload: CreateStorePayload,
): Promise<CreateStoreResponse> => {
  const authHeader = getAuthorizationHeader()
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  }
  if (authHeader) headers.Authorization = authHeader

  const response = await fetch(`${API_BASE_URL}/${tenantId}/business`, {
    method: 'POST',
    headers,
    body: JSON.stringify(payload),
  })

  const contentType = response.headers.get('content-type') ?? ''
  const data = contentType.includes('application/json') ? await response.json() : null

  if (!response.ok) {
    const message =
      (data && typeof data === 'object' && 'message' in data && data.message) ||
      `Request failed with status ${response.status}`
    return { message, success: false }
  }

  return { message: 'Store created.', success: true, ...(data ?? {}) }
}

export const sendInvitation = async (
  tenantId: number,
  payload: SendInvitationPayload,
): Promise<SendInvitationResponse> => {
  const authHeader = getAuthorizationHeader()
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  }
  if (authHeader) headers.Authorization = authHeader

  const response = await fetch(`${API_BASE_URL}/${tenantId}/invitation`, {
    method: 'POST',
    headers,
    body: JSON.stringify(payload),
  })

  const contentType = response.headers.get('content-type') ?? ''
  const data = contentType.includes('application/json') ? await response.json() : null

  if (!response.ok) {
    const message =
      (data && typeof data === 'object' && 'message' in data && data.message) ||
      `Request failed with status ${response.status}`
    return { message, success: false }
  }

  return { message: 'Invitation sent.', success: true, ...(data ?? {}) }
}
