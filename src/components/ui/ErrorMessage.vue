<template>
  <div class="mx-4 rounded-xl border border-rose-100 bg-rose-50 px-4 py-3 text-center text-sm text-rose-600">
    {{ message }}
  </div>
</template>

<script setup lang="ts">
defineProps<{
  message: string
}>()
</script>
