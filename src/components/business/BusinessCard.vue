<template>
  <button
    type="button"
    class="group w-full overflow-hidden rounded-2xl bg-white text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
    @click="handleClick"
  >
    <img
      :src="imageUrl"
      :alt="business.name"
      class="h-28 w-full object-cover bg-slate-100"
      @error="handleImageError"
    />
    <div class="space-y-1 p-3">
      <div class="text-sm font-semibold text-slate-900">
        {{ business.name }}
      </div>
      <div class="text-xs text-slate-500">
        {{ discountCount }} active discounts
      </div>
      <div class="inline-flex rounded-full bg-rose-50 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-rose-600">
        {{ discountTag }}
      </div>
    </div>
  </button>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { FALLBACK_IMAGE } from '../../utils/constants'
import type { Business } from '../../types/business'

const props = defineProps<{
  business: Business
}>()

const emit = defineEmits<{
  (event: 'click', business: Business): void
}>()

const imageUrl = computed(() => props.business.imageUrl || FALLBACK_IMAGE)

const discountCount = computed(() => props.business.discountCount ?? 0)

const discountTag = computed(() => {
  if (props.business.maxDiscount) {
    return `Up to ${props.business.maxDiscount}% off`
  }

  if (props.business.specialOffer) {
    return props.business.specialOffer
  }

  return 'New deals'
})

const handleClick = () => {
  emit('click', props.business)
}

const handleImageError = (event: Event) => {
  const target = event.target as HTMLImageElement | null
  if (target) {
    target.src = FALLBACK_IMAGE
  }
}
</script>
