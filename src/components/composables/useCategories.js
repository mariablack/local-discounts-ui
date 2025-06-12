import { ref, onMounted } from 'vue'
import { fetchCategories } from '../services/api'

export function useCategories() {
  const categories = ref([])
  const loading = ref(false)
  const error = ref('')

  const loadCategories = async () => {
    try {
      loading.value = true
      error.value = ''
      categories.value = await fetchCategories()
    } catch (err) {
      error.value = 'Failed to load categories'
      console.error('Error loading categories:', err)
    } finally {
      loading.value = false
    }
  }

  onMounted(() => {
    loadCategories()
  })

  return {
    categories,
    loading,
    error,
    refetch: loadCategories
  }
}