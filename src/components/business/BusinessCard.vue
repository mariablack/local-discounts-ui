<template>
  <div class="business-card" @click="handleClick">
    <img 
      :src="imageUrl" 
      :alt="business.name" 
      class="business-image"
      @error="handleImageError"
    />
    <div class="business-info">
      <div class="business-name">{{ business.name }}</div>
      <div class="discount-count">{{ discountCount }} active discounts</div>
      <div class="discount-tag">{{ discountTag }}</div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'BusinessCard',
  props: {
    business: {
      type: Object,
      required: true
    }
  },
  emits: ['click'],
  computed: {
    imageUrl() {
      return this.business.imageUrl || 
             `https://via.placeholder.com/300x200?text=${encodeURIComponent(this.business.name)}`
    },
    discountCount() {
      return this.business.discountCount || 0
    },
    discountTag() {
      if (this.business.maxDiscount) {
        return `Up to ${this.business.maxDiscount}% OFF`
      }
      if (this.business.specialOffer) {
        return this.business.specialOffer
      }
      return 'New Deals'
    }
  },
  methods: {
    handleClick() {
      this.$emit('click', this.business)
    },
    handleImageError(event) {
      event.target.src = 'https://via.placeholder.com/300x200?text=Store'
    }
  }
}
</script>

<style scoped>
.business-card {
  background-color: var(--card-color);
  border-radius: 12px;
  overflow: hidden;
  box-shadow: var(--shadow);
  transition: transform 0.2s;
  cursor: pointer;
}

.business-card:active {
  transform: scale(0.98);
}

.business-image {
  width: 100%;
  height: 120px;
  object-fit: cover;
  background-color: #eee;
}

.business-info {
  padding: 12px;
}

.business-name {
  font-weight: bold;
  margin-bottom: 4px;
  font-size: 16px;
}

.discount-count {
  color: #666;
  font-size: 14px;
}

.discount-tag {
  background-color: #ffebee;
  color: #f44336;
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 12px;
  font-weight: bold;
  display: inline-block;
  margin-top: 6px;
}
</style>