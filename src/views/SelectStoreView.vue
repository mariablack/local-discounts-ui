<template>
  <div class="min-h-screen bg-slate-50">
    <AppHeader title="Select Store" />

    <main class="mx-auto flex max-w-md flex-col gap-4 px-4 py-10">
      <div class="rounded-2xl bg-white p-6 shadow-sm">
        <h2 class="text-lg font-semibold text-slate-900">Choose a store</h2>
        <p class="mt-1 text-sm text-slate-500">
          Select which store you want to manage.
        </p>

        <ul class="mt-6 space-y-3">
          <li
            v-for="store in stores"
            :key="store.id"
          >
            <button
              class="w-full rounded-xl border border-slate-200 px-4 py-4 text-left text-sm font-medium text-slate-900 transition hover:border-slate-400 hover:bg-slate-50"
              @click="selectStore(store.id)"
            >
              {{ store.name }}
            </button>
          </li>
        </ul>
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'
import AppHeader from '../components/layout/AppHeader.vue'
import { useAuth } from '../composables/useAuth'

const router = useRouter()
const { stores, setActiveStore } = useAuth()

onMounted(() => {
  if (!stores.value || stores.value.length === 0) {
    router.replace('/dashboard')
  }
})

const selectStore = (id: number) => {
  setActiveStore(id)
  router.push('/dashboard')
}
</script>
