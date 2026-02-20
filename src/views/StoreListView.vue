<template>
  <div class="min-h-screen bg-slate-50 pb-20">
    <AppHeader title="Discover Stores" />

    <main class="mx-auto max-w-5xl space-y-4 pb-4">
      <SearchBox v-model="searchQuery" placeholder="Search stores..." />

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
    </main>

    <AppNavbar />
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import AppHeader from '../components/layout/AppHeader.vue'
import AppNavbar from '../components/layout/AppNavbar.vue'
import SearchBox from '../components/ui/SearchBox.vue'
import CategoryFilter from '../components/ui/CategoryFilter.vue'
import BusinessGrid from '../components/business/BusinessGrid.vue'
import { useCategories } from '../composables/useCategories'
import { useBusinesses } from '../composables/useBusinesses'
import type { Business, Id } from '../types/business'

const searchQuery = ref('')
const activeCategory = ref<Id | 'all'>('all')

const { categories, loading: loadingCategories } = useCategories()
const { businesses, loading: loadingBusinesses, error: errorMessage } = useBusinesses()

const filteredBusinesses = computed(() => {
  let filtered = businesses.value

  if (activeCategory.value !== 'all') {
    filtered = filtered.filter(
      (business) =>
        business.categoryId === activeCategory.value ||
        business.category?.id === activeCategory.value
    )
  }

  if (searchQuery.value.trim()) {
    const query = searchQuery.value.toLowerCase().trim()
    filtered = filtered.filter(
      (business) =>
        business.name.toLowerCase().includes(query) ||
        business.description?.toLowerCase().includes(query)
    )
  }

  return filtered
})

const setActiveCategory = (categoryId: Id | 'all') => {
  activeCategory.value = categoryId
}

const handleBusinessSelection = (business: Business) => {
  console.log('Selected business:', business)
  alert(`Selected: ${business.name}`)
}
</script>
