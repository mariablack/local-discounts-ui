<template>
  <section class="px-4">
    <LoadingSpinner v-if="loading" />

    <ErrorMessage v-else-if="error" :message="error" />

    <div v-else-if="businesses.length === 0" class="py-10 text-center text-sm text-slate-500">
      No stores found
    </div>

    <div v-else class="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
      <BusinessCard
        v-for="business in businesses"
        :key="business.id"
        :business="business"
        @click="$emit('business-selected', business)"
      />
    </div>
  </section>
</template>

<script setup lang="ts">
import BusinessCard from './BusinessCard.vue'
import LoadingSpinner from '../ui/LoadingSpinner.vue'
import ErrorMessage from '../ui/ErrorMessage.vue'
import type { Business } from '../../types/business'

defineProps<{
  businesses: Business[]
  loading?: boolean
  error?: string
}>()

defineEmits<{
  (event: 'business-selected', business: Business): void
}>()
</script>
