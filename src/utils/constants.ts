export const API_BASE_URL =
  process.env.VUE_APP_API_BASE_URL || 'http://localhost:8080/api/v1'

export const FALLBACK_IMAGE =
  'https://via.placeholder.com/300x200?text=Store'

export const NAV_ITEMS = [
  { name: 'Home', route: '/', icon: 'HomeIcon' },
  { name: 'Saved', route: '/saved', icon: 'ShoppingCartIcon' },
  { name: 'Profile', route: '/profile', icon: 'UserIcon' }
] as const
