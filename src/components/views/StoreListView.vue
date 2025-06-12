<template>
  <div class="store-list-view">
    <AppHeader title="Discover Stores" />
    
    <SearchBox 
      v-model="searchQuery"
      placeholder="Search stores..."
    />
    
    <CategoryFilter
      :categories="categories"
      :active-category="activeCategory"
      :loading="loadingCategories"
      @category-selected="setActiveCategory"
    />
    
    <BusinessGrid
      :businesses="filteredBusinesses"
      :loading="loadingBusinesses"
      :error="errorMessage"
      @business-selected="handleBusinessSelection"
    />
    
    <AppNavbar />
  </div>
</template>

<script>
import { ref, computed } from 'vue'
import AppHeader from '../layout/AppHeader.vue'
import AppNavbar from '../layout/AppNavbar.vue'
import SearchBox from '../ui/SearchBox.vue'
import CategoryFilter from '../ui/CategoryFilter.vue'
import BusinessGrid from '../business/BusinessGrid.vue'
import { useCategories } from '../composables/useCategories'
import { useBusinesses } from '../composables/useBusinesses'

export default {
  name: 'StoreListView',
  components: {
    AppHeader,
    AppNavbar,
    SearchBox,
    CategoryFilter,
    BusinessGrid
  },
  setup() {
    const searchQuery = ref('')
    const activeCategory = ref('all')

    const { categories, loading: loadingCategories } = useCategories()
    const { businesses, loading: loadingBusinesses, error: errorMessage } = useBusinesses()

    const filteredBusinesses = computed(() => {
      let filtered = businesses.value

      // Filter by category
      if (activeCategory.value !== 'all') {
        filtered = filtered.filter(business => 
          business.categoryId === activeCategory.value || 
          business.category?.id === activeCategory.value
        )
      }

      // Filter by search query
      if (searchQuery.value.trim()) {
        const query = searchQuery.value.toLowerCase().trim()
        filtered = filtered.filter(business =>
          business.name.toLowerCase().includes(query) ||
          (business.description && business.description.toLowerCase().includes(query))
        )
      }

      return filtered
    })

    const setActiveCategory = (categoryId) => {
      activeCategory.value = categoryId
    }

    const handleBusinessSelection = (business) => {
      console.log('Selected business:', business)
      // Handle navigation or modal opening
      alert(`Selected: ${business.name}`)
    }

    return {
      searchQuery,
      activeCategory,
      categories,
      businesses,
      loadingCategories,
      loadingBusinesses,
      errorMessage,
      filteredBusinesses,
      setActiveCategory,
      handleBusinessSelection
    }
  }
}
</script>

<style scoped>
.store-list-view {
  padding-bottom: 70px;
}
</style>