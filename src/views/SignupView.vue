<template>
  <div class="min-h-screen bg-slate-50">
    <AppHeader title="Create Account" />

    <main class="mx-auto flex max-w-md flex-col gap-6 px-4 py-10">
      <div class="rounded-2xl bg-white p-6 shadow-sm">
        <h2 class="text-lg font-semibold text-slate-900">Sign up</h2>
        <p class="mt-1 text-sm text-slate-500">
          Use your details to create a new account.
        </p>

        <form class="mt-6 space-y-4" @submit.prevent="handleSubmit">
          <div class="space-y-2">
            <label class="text-xs font-semibold uppercase tracking-wide text-slate-500">Username</label>
            <input
              v-model.trim="form.username"
              type="text"
              autocomplete="username"
              required
              class="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
              placeholder="myuser"
            />
          </div>

          <div class="space-y-2">
            <label class="text-xs font-semibold uppercase tracking-wide text-slate-500">Email</label>
            <input
              v-model.trim="form.email"
              type="email"
              autocomplete="email"
              required
              class="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
              placeholder="mail@home.com"
            />
          </div>

          <div class="space-y-2">
            <label class="text-xs font-semibold uppercase tracking-wide text-slate-500">Password</label>
            <input
              v-model.trim="form.password"
              type="password"
              autocomplete="new-password"
              required
              class="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
              placeholder="mypass"
            />
          </div>

          <button
            type="submit"
            class="w-full rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold uppercase tracking-wide text-white transition hover:bg-slate-800"
            :disabled="loading"
          >
            {{ loading ? 'Creating...' : 'Create account' }}
          </button>
        </form>

        <p v-if="errorMessage" class="mt-4 text-sm text-rose-600">
          {{ errorMessage }}
        </p>
        <p v-else-if="successMessage" class="mt-4 text-sm text-emerald-600">
          {{ successMessage }}
        </p>
      </div>

      <div class="text-center text-sm text-slate-500">
        Already have an account?
        <RouterLink class="font-semibold text-slate-900" to="/login">Log in</RouterLink>
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import { useRouter, RouterLink } from 'vue-router'
import AppHeader from '../components/layout/AppHeader.vue'
import { signup } from '../services/auth'
import type { SignupPayload } from '../types/auth'

const router = useRouter()

const form = reactive<SignupPayload>({
  username: 'myuser',
  email: 'mail@home.com',
  password: 'mypass'
})

const loading = ref(false)
const errorMessage = ref('')
const successMessage = ref('')

const handleSubmit = async () => {
  loading.value = true
  errorMessage.value = ''
  successMessage.value = ''

  const response = await signup(form)

  loading.value = false

  if (response.success) {
    successMessage.value = response.message
    setTimeout(() => {
      router.push('/')
    }, 300)
    return
  }

  errorMessage.value = response.message || 'There was an issue on registration.'
}
</script>
