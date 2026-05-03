<template>
  <div class="min-h-screen bg-slate-50">
    <AppHeader title="Discover Deals" />

    <main class="mx-auto max-w-2xl px-4 py-10 space-y-6">
      <div class="rounded-2xl bg-white p-6 shadow-sm">
        <h2 class="text-lg font-semibold text-slate-900">Welcome back!</h2>
        <p class="mt-1 text-sm text-slate-500">
          Browse local business discounts and save your favourite deals.
        </p>
      </div>

      <div class="grid grid-cols-2 gap-4">
        <div class="rounded-2xl bg-white p-5 shadow-sm flex flex-col gap-1">
          <span class="text-2xl font-bold text-slate-900">0</span>
          <span class="text-xs text-slate-500 uppercase tracking-wide">Saved deals</span>
        </div>
        <div class="rounded-2xl bg-white p-5 shadow-sm flex flex-col gap-1">
          <span class="text-2xl font-bold text-slate-900">0</span>
          <span class="text-xs text-slate-500 uppercase tracking-wide">Active orders</span>
        </div>
      </div>

      <div class="rounded-2xl bg-white p-6 shadow-sm">
        <h3 class="text-sm font-semibold text-slate-700 uppercase tracking-wide mb-3">
          Nearby stores
        </h3>
        <p class="text-sm text-slate-400">No stores available yet.</p>
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import AppHeader from '../components/layout/AppHeader.vue'
</script>
