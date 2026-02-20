<template>
  <div class="px-4">
    <label class="relative block">
      <span class="sr-only">Search stores</span>
      <SearchIcon className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" :size="20" />
      <input
        type="text"
        class="w-full rounded-full border border-slate-200 bg-white py-3 pl-11 pr-4 text-sm text-slate-900 shadow-sm outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
        :placeholder="placeholder"
        :value="modelValue"
        @input="handleInput"
      />
    </label>
  </div>
</template>

<script setup lang="ts">
import SearchIcon from '../icons/SearchIcon.vue'

withDefaults(
  defineProps<{
    modelValue: string
    placeholder?: string
  }>(),
  {
    placeholder: 'Search...'
  }
)

const emit = defineEmits<{
  (event: 'update:modelValue', value: string): void
}>()

const handleInput = (event: Event) => {
  const target = event.target as HTMLInputElement | null
  emit('update:modelValue', target?.value ?? '')
}
</script>
