import { onMounted, ref } from 'vue'
import { fetchBusinesses } from '../services/api'
import type { Business } from '../types/business'

export function useBusinesses() {
  const businesses = ref<Business[]>([])
  const loading = ref(false)
  const error = ref('')

  const loadBusinesses = async () => {
    try {
      loading.value = true
      error.value = ''
      businesses.value = await fetchBusinesses()
    } catch (err) {
      error.value = 'Failed to load stores. Please check your connection and try again.'
      console.error('Error loading businesses:', err)
    } finally {
      loading.value = false
    }
  }

  onMounted(() => {
    loadBusinesses()
  })

  return {
    businesses,
    loading,
    error,
    refetch: loadBusinesses
  }
}
