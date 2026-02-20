<template>
  <div class="min-h-screen bg-slate-50 pb-20">
    <AppHeader title="Profile" />
    <main class="mx-auto max-w-5xl px-4 py-10 text-center">
      <div v-if="isAuthenticated" class="space-y-4">
        <p class="text-sm text-slate-500">You are signed in.</p>
        <button
          type="button"
          class="rounded-xl bg-slate-900 px-4 py-3 text-xs font-semibold uppercase tracking-wide text-white transition hover:bg-slate-800"
          @click="handleLogout"
        >
          Log out
        </button>
      </div>
      <div v-else class="space-y-4 text-sm text-slate-500">
        <p>Sign in to personalize your experience.</p>
        <RouterLink class="font-semibold text-slate-900" to="/login">Log in</RouterLink>
      </div>
    </main>
    <AppNavbar />
  </div>
</template>

<script setup lang="ts">
import { RouterLink, useRouter } from 'vue-router'
import AppHeader from '../components/layout/AppHeader.vue'
import AppNavbar from '../components/layout/AppNavbar.vue'
import { useAuth, clearAuth } from '../composables/useAuth'

const router = useRouter()
const { isAuthenticated } = useAuth()

const handleLogout = () => {
  clearAuth()
  router.push('/login')
}
</script>
