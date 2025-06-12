<template>
  <div>
    <LoadingSpinner v-if="loading" />
    
    <ErrorMessage 
      v-else-if="error" 
      :message="error" 
    />
    
    <div v-else-if="businesses.length === 0" class="no-results">
      No stores found
    </div>
    
    <div v-else class="business-grid">
      <BusinessCard
        v-for="business in businesses"
        :key="business.id"
        :business="business"
        @click="$emit('business-selected', business)"
      />
    </div>
  </div>
</template>

<script>
import BusinessCard from './BusinessCard.vue'
import LoadingSpinner from '../ui/LoadingSpinner.vue'
import ErrorMessage from '../ui/ErrorMessage.vue'

export default {
  name: 'BusinessGrid',
  components: {
    BusinessCard,
    LoadingSpinner,
    ErrorMessage
  },
  props: {
    businesses: {
      type: Array,
      default: () => []
    },
    loading: {
      type: Boolean,
      default: false
    },
    error: {
      type: String,
      default: ''
    }
  },
  emits: ['business-selected']
}
</script>

<style scoped>
.business-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
  padding: 16px;
}

.no-results {
  text-align: center;
  padding: 40px;
  color: #666;
}
</style>