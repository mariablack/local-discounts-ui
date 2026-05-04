import { computed, ref } from 'vue'
import { refreshToken } from '../services/auth'
import type { Store, UserType } from '../types/auth'

const REFRESH_INTERVAL_MS = 10 * 60 * 1000
const STORAGE_KEY = 'auth'

interface StoredAuth {
  token: string
  tokenType: string
  expiresIn: number | null
  userType: UserType | null
  tenantId: number | null
  storeId: number | null
  stores: Store[] | null
}

const loadFromStorage = (): StoredAuth | null => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? (JSON.parse(raw) as StoredAuth) : null
  } catch {
    return null
  }
}

const saveToStorage = (data: StoredAuth) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
}

const removeFromStorage = () => {
  localStorage.removeItem(STORAGE_KEY)
}

const stored = loadFromStorage()

const token = ref<string | null>(stored?.token ?? null)
const tokenType = ref<string>(stored?.tokenType ?? 'Bearer')
const expiresIn = ref<number | null>(stored?.expiresIn ?? null)
const userType = ref<UserType | null>(stored?.userType ?? null)
const tenantId = ref<number | null>(stored?.tenantId ?? null)
const storeId = ref<number | null>(stored?.storeId ?? null)
const stores = ref<Store[] | null>(stored?.stores ?? null)

let refreshIntervalId: ReturnType<typeof setInterval> | null = null
let refreshInFlight = false

const stopRefreshScheduler = () => {
  if (!refreshIntervalId) return
  clearInterval(refreshIntervalId)
  refreshIntervalId = null
}

const persist = () => {
  saveToStorage({
    token: token.value!,
    tokenType: tokenType.value,
    expiresIn: expiresIn.value,
    userType: userType.value,
    tenantId: tenantId.value,
    storeId: storeId.value,
    stores: stores.value,
  })
}

const runRefreshToken = async () => {
  if (!token.value || refreshInFlight) return

  refreshInFlight = true
  const response = await refreshToken(token.value)
  refreshInFlight = false

  if (!response.success) {
    clearAuth()
    return
  }

  if (response.token) token.value = response.token
  if (response.tokenType) tokenType.value = response.tokenType
  if (typeof response.expiresIn === 'number') expiresIn.value = response.expiresIn

  persist()
}

const startRefreshScheduler = () => {
  stopRefreshScheduler()
  refreshIntervalId = setInterval(() => {
    void runRefreshToken()
  }, REFRESH_INTERVAL_MS)
}

export const setAuth = (payload: {
  token: string
  tokenType?: string
  expiresIn?: number
  userType?: UserType
  tenantId?: number | null
  storeId?: number | null
  stores?: Store[] | null
}) => {
  token.value = payload.token
  tokenType.value = payload.tokenType ?? 'Bearer'
  expiresIn.value = payload.expiresIn ?? null
  userType.value = payload.userType ?? null
  tenantId.value = payload.tenantId ?? null
  storeId.value = payload.storeId ?? null
  stores.value = payload.stores ?? null

  persist()
  startRefreshScheduler()
}

export const setActiveStore = (id: number) => {
  storeId.value = id
  persist()
}

export const clearAuth = () => {
  stopRefreshScheduler()
  token.value = null
  tokenType.value = 'Bearer'
  expiresIn.value = null
  userType.value = null
  tenantId.value = null
  storeId.value = null
  stores.value = null
  removeFromStorage()
}

export const getAuthorizationHeader = () => {
  if (!token.value) return null
  return `${tokenType.value} ${token.value}`
}

if (token.value) {
  startRefreshScheduler()
}

export const useAuth = () => ({
  token,
  tokenType,
  expiresIn,
  userType,
  tenantId,
  storeId,
  stores,
  isAuthenticated: computed(() => Boolean(token.value)),
  setAuth,
  setActiveStore,
  clearAuth,
})
