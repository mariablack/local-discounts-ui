<template>
  <header class="sticky top-0 z-20 border-b border-slate-900/10 bg-white/80 px-4 py-4 backdrop-blur">
    <div class="mx-auto flex max-w-5xl items-center justify-between">
      <h1 class="text-lg font-semibold text-slate-900">{{ title }}</h1>
      <span class="rounded-full bg-slate-900 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-white">
        Local Deals
      </span>
    </div>
  </header>
</template>

<script setup lang="ts">
defineProps<{
  title: string
}>()
</script>
