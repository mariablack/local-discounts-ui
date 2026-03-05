import { computed, ref } from 'vue'
import { refreshToken } from '../services/auth'

const REFRESH_INTERVAL_MS = 10 * 60 * 1000

const token = ref<string | null>(null)
const tokenType = ref<string | null>(null)
const expiresIn = ref<number | null>(null)
let refreshIntervalId: ReturnType<typeof setInterval> | null = null
let refreshInFlight = false

const stopRefreshScheduler = () => {
  if (!refreshIntervalId) return
  clearInterval(refreshIntervalId)
  refreshIntervalId = null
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

  if (response.token) {
    token.value = response.token
  }
  if (response.tokenType) {
    tokenType.value = response.tokenType
  }
  if (typeof response.expiresIn === 'number') {
    expiresIn.value = response.expiresIn
  }
}

const startRefreshScheduler = () => {
  stopRefreshScheduler()
  refreshIntervalId = setInterval(() => {
    void runRefreshToken()
  }, REFRESH_INTERVAL_MS)
}

export const setAuth = (payload: { token: string; tokenType?: string; expiresIn?: number }) => {
  token.value = payload.token
  tokenType.value = payload.tokenType ?? 'Bearer'
  expiresIn.value = payload.expiresIn ?? null
  startRefreshScheduler()
}

export const clearAuth = () => {
  stopRefreshScheduler()
  token.value = null
  tokenType.value = null
  expiresIn.value = null
}

export const getAuthorizationHeader = () => {
  if (!token.value) return null
  return `${tokenType.value ?? 'Bearer'} ${token.value}`
}

export const useAuth = () => ({
  token,
  tokenType,
  expiresIn,
  isAuthenticated: computed(() => Boolean(token.value)),
  setAuth,
  clearAuth
})
