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
