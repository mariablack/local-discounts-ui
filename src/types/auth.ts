export interface SignupPayload {
  username: string
  email: string
  password: string
}

export interface LoginPayload {
  email: string
  password: string
}

export interface AuthResponse {
  message: string
  success: boolean
}

export interface Role {
  id: number
  name: string
  authority: string
}

export type UserType = 'CUSTOMER' | 'BUSINESS' | 'GLOBAL_USER'

export interface LoginResponse extends AuthResponse {
  token?: string
  tokenType?: string
  expiresIn?: number
  roles?: Role[]
  userType?: UserType
  tenantId?: number | null
  stores?: unknown
}
