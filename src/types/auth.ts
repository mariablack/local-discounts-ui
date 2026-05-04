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

export interface Store {
  id: number
  name: string
}

export interface LoginResponse extends AuthResponse {
  token?: string
  tokenType?: string
  expiresIn?: number
  roles?: Role[]
  userType?: UserType
  tenantId?: number | null
  stores?: Store[] | null
}

export interface TenantRegisterPayload {
  businessName: string
  ownerEmail: string
  subdomain: string
  ownerUsername: string
  password: string
}

export interface TenantRegisterResponse extends AuthResponse {
  tenantId?: number
  subdomain?: string
  verificationEmailSent?: string
}
