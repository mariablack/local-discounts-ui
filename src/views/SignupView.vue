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
              @blur="touched.username = true"
              class="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
              placeholder="myuser"
            />
            <p v-if="touched.username && !form.username.trim()" class="text-xs text-rose-600">
              Username is required.
            </p>
          </div>

          <div class="space-y-2">
            <label class="text-xs font-semibold uppercase tracking-wide text-slate-500">Email</label>
            <input
              v-model.trim="form.email"
              type="email"
              autocomplete="email"
              required
              @blur="touched.email = true"
              class="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
              placeholder="mail@home.com"
            />
            <p v-if="touched.email && !form.email.trim()" class="text-xs text-rose-600">
              Email is required.
            </p>
          </div>

          <div class="space-y-2">
            <label class="text-xs font-semibold uppercase tracking-wide text-slate-500">Password</label>
            <input
              v-model.trim="form.password"
              type="password"
              autocomplete="new-password"
              required
              @blur="touched.password = true"
              class="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
              placeholder="mypass"
            />
            <p v-if="touched.password && !form.password.trim()" class="text-xs text-rose-600">
              Password is required.
            </p>
          </div>

          <button
            type="submit"
            class="w-full rounded-xl px-4 py-3 text-sm font-semibold uppercase tracking-wide text-white transition"
            :class="
              loading || !isFormValid
                ? 'cursor-not-allowed bg-slate-400'
                : 'bg-slate-900 hover:bg-slate-800'
            "
            :disabled="loading || !isFormValid"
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
import { computed, reactive, ref } from 'vue'
import { RouterLink } from 'vue-router'
import AppHeader from '../components/layout/AppHeader.vue'
import { signup } from '../services/auth'
import type { SignupPayload } from '../types/auth'

const form = reactive<SignupPayload>({
  username: '',
  email: '',
  password: ''
})

const loading = ref(false)
const errorMessage = ref('')
const successMessage = ref('')
const isFormValid = computed(
  () =>
    form.username.trim().length > 0 &&
    form.email.trim().length > 0 &&
    form.password.trim().length > 0
)
const touched = reactive({
  username: false,
  email: false,
  password: false
})

const handleSubmit = async () => {
  touched.username = true
  touched.email = true
  touched.password = true

  if (!isFormValid.value) {
    return
  }

  loading.value = true
  errorMessage.value = ''
  successMessage.value = ''

  const response = await signup(form)

  loading.value = false

  if (response.success) {
    successMessage.value = 'Please check you email and verify your main address'
    return
  }

  errorMessage.value = response.message || 'There was an issue on registration.'
}
</script>
