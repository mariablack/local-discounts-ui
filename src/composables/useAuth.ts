import { computed, ref } from 'vue'

const hasWindow = typeof window !== 'undefined'

const readStorage = (key: string) => (hasWindow ? window.localStorage.getItem(key) : null)

const token = ref<string | null>(readStorage('auth_token'))
const tokenType = ref<string | null>(readStorage('auth_token_type'))
const parseExpiresIn = () => {
  const raw = readStorage('auth_expires_in')
  if (!raw) return null
  const parsed = Number(raw)
  return Number.isFinite(parsed) ? parsed : null
}

const expiresIn = ref<number | null>(parseExpiresIn())

const persistValue = (key: string, value: string | null) => {
  if (!hasWindow) return
  if (value) {
    window.localStorage.setItem(key, value)
  } else {
    window.localStorage.removeItem(key)
  }
}

export const setAuth = (payload: { token: string; tokenType?: string; expiresIn?: number }) => {
  token.value = payload.token
  tokenType.value = payload.tokenType ?? 'Bearer'
  expiresIn.value = payload.expiresIn ?? null

  persistValue('auth_token', token.value)
  persistValue('auth_token_type', tokenType.value)
  persistValue('auth_expires_in', expiresIn.value ? String(expiresIn.value) : null)
}

export const clearAuth = () => {
  token.value = null
  tokenType.value = null
  expiresIn.value = null

  persistValue('auth_token', null)
  persistValue('auth_token_type', null)
  persistValue('auth_expires_in', null)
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
