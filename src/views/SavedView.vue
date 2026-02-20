<template>
  <div class="min-h-screen bg-slate-50 pb-20">
    <AppHeader title="Saved Deals" />
    <main class="mx-auto max-w-5xl px-4 py-10 text-center text-sm text-slate-500">
      You have no saved deals yet.
    </main>
    <AppNavbar />
  </div>
</template>

<script setup lang="ts">
import AppHeader from '../components/layout/AppHeader.vue'
import AppNavbar from '../components/layout/AppNavbar.vue'
</script>
