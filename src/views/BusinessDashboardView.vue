<template>
  <div class="min-h-screen bg-slate-50">
    <AppHeader title="Business Dashboard" />

    <main class="mx-auto max-w-3xl px-4 py-10 space-y-6">
      <div class="rounded-2xl bg-white p-6 shadow-sm">
        <h2 class="text-lg font-semibold text-slate-900">Dashboard</h2>
        <p class="mt-1 text-sm text-slate-500">
          Manage your discounts, track orders, and grow your customer base.
        </p>
      </div>

      <div class="grid grid-cols-3 gap-4">
        <div class="rounded-2xl bg-white p-5 shadow-sm flex flex-col gap-1">
          <span class="text-2xl font-bold text-slate-900">0</span>
          <span class="text-xs text-slate-500 uppercase tracking-wide">Active discounts</span>
        </div>
        <div class="rounded-2xl bg-white p-5 shadow-sm flex flex-col gap-1">
          <span class="text-2xl font-bold text-slate-900">0</span>
          <span class="text-xs text-slate-500 uppercase tracking-wide">Pending orders</span>
        </div>
        <div class="rounded-2xl bg-white p-5 shadow-sm flex flex-col gap-1">
          <span class="text-2xl font-bold text-slate-900">0</span>
          <span class="text-xs text-slate-500 uppercase tracking-wide">Customers</span>
        </div>
      </div>

      <div class="rounded-2xl bg-white p-6 shadow-sm">
        <h3 class="text-sm font-semibold text-slate-700 uppercase tracking-wide mb-3">
          Recent activity
        </h3>
        <p class="text-sm text-slate-400">No activity yet.</p>
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import AppHeader from '../components/layout/AppHeader.vue'
</script>
