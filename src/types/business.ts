export type Id = string | number

export interface Category {
  id: Id
  name: string
}

export interface Business {
  id: Id
  name: string
  description?: string
  categoryId?: Id
  category?: Category
  imageUrl?: string
  discountCount?: number
  maxDiscount?: number
  specialOffer?: string
}

export interface CreateStorePayload {
  name: string
  description: string
  phoneNumber: string
  address: string
  postalcode: string
  country: string
  city: string
  lat: number | null
  lng: number | null
  businessCategoryIds: number[]
}

export interface CreateStoreResponse {
  message: string
  success: boolean
  id?: Id
}

export type InvitationType = 'ROLE_BUSINESS_USER' | 'ROLE_BUSINESS_OWNER'

export interface SendInvitationPayload {
  recipientEmail: string
  roleToAssign: InvitationType
  storeId: number
  recipientType: 'BUSINESS_USER'
  maxUsers: number | string
}

export interface SendInvitationResponse {
  message: string
  success: boolean
}
