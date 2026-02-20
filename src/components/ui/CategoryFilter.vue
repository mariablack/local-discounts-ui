<template>
  <div class="px-4">
    <div v-if="loading" class="text-xs uppercase tracking-wide text-slate-400">
      Loading categories...
    </div>
    <div v-else class="flex gap-2 overflow-x-auto pb-2">
      <button
        class="whitespace-nowrap rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-wide transition"
        :class="activeCategory === 'all'
          ? 'border-slate-900 bg-slate-900 text-white'
          : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'"
        @click="selectCategory('all')"
      >
        All
      </button>
      <button
        v-for="category in categories"
        :key="category.id"
        class="whitespace-nowrap rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-wide transition"
        :class="activeCategory === category.id
          ? 'border-slate-900 bg-slate-900 text-white'
          : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'"
        @click="selectCategory(category.id)"
      >
        {{ category.name }}
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Category, Id } from '../../types/business'

defineProps<{
  categories: Category[]
  activeCategory: Id | 'all'
  loading?: boolean
}>()

const emit = defineEmits<{
  (event: 'category-selected', categoryId: Id | 'all'): void
}>()

const selectCategory = (categoryId: Id | 'all') => {
  emit('category-selected', categoryId)
}
</script>
