<template>
  <div class="categories" v-if="!loading">
    <div 
      class="category" 
      :class="{ active: activeCategory === 'all' }"
      @click="selectCategory('all')"
    >
      All
    </div>
    <div 
      v-for="category in categories" 
      :key="category.id"
      class="category" 
      :class="{ active: activeCategory === category.id }"
      @click="selectCategory(category.id)"
    >
      {{ category.name }}
    </div>
  </div>
</template>

<script>
export default {
  name: 'CategoryFilter',
  props: {
    categories: {
      type: Array,
      default: () => []
    },
    activeCategory: {
      type: [String, Number],
      default: 'all'
    },
    loading: {
      type: Boolean,
      default: false
    }
  },
  emits: ['category-selected'],
  methods: {
    selectCategory(categoryId) {
      this.$emit('category-selected', categoryId)
    }
  }
}
</script>

<style scoped>
.categories {
  display: flex;
  overflow-x: auto;
  padding: 12px 16px;
  gap: 12px;
  scrollbar-width: none;
}

.categories::-webkit-scrollbar {
  display: none;
}

.category {
  background-color: white;
  border-radius: 20px;
  padding: 8px 16px;
  white-space: nowrap;
  box-shadow: 0 2px 4px rgba(0,0,0,0.05);
  border: 1px solid #eee;
  cursor: pointer;
  transition: all 0.2s;
}

.category:hover {
  transform: translateY(-1px);
}

.category.active {
  background-color: var(--primary-color);
  color: white;
}
</style>