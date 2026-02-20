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

export interface LoginResponse extends AuthResponse {
  token?: string
  tokenType?: string
  expiresIn?: number
}
