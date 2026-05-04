<template>
  <div class="min-h-screen bg-slate-50">
    <AppHeader title="Welcome Back" />

    <main class="mx-auto flex max-w-md flex-col gap-6 px-4 py-10">
      <div class="rounded-2xl bg-white p-6 shadow-sm">
        <h2 class="text-lg font-semibold text-slate-900">Log in</h2>
        <p class="mt-1 text-sm text-slate-500">
          Access your account and manage your saved deals.
        </p>

        <form class="mt-6 space-y-4" @submit.prevent="handleSubmit">
          <div class="space-y-2">
            <label class="text-xs font-semibold uppercase tracking-wide text-slate-500">Email</label>
            <input
              v-model.trim="form.email"
              type="email"
              autocomplete="email"
              required
              @blur="touched.email = true"
              class="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
              placeholder="john@example.com"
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
              autocomplete="current-password"
              required
              @blur="touched.password = true"
              class="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
              placeholder="securePassword123"
            />
            <p v-if="touched.password && !form.password.trim()" class="text-xs text-rose-600">
              Password is required.
            </p>
            <div class="text-right text-xs">
              <button
                type="button"
                class="font-semibold text-slate-900"
                :disabled="forgotLoading"
                @click="handleForgotPassword"
              >
                {{ forgotLoading ? 'Sending...' : 'Forgot password?' }}
              </button>
            </div>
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
            {{ loading ? 'Signing in...' : 'Log in' }}
          </button>
        </form>

        <p v-if="errorMessage" class="mt-4 text-sm text-rose-600">
          {{ errorMessage }}
        </p>
        <p v-else-if="forgotMessage" class="mt-4 text-sm text-emerald-600">
          {{ forgotMessage }}
        </p>
        <p v-else-if="successMessage" class="mt-4 text-sm text-emerald-600">
          {{ successMessage }}
        </p>
      </div>

      <div class="text-center text-sm text-slate-500">
        New here?
        <RouterLink class="font-semibold text-slate-900" to="/signup">Create an account</RouterLink>
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import { computed, reactive, ref, watch } from 'vue'
import { useRouter, useRoute, RouterLink } from 'vue-router'
import AppHeader from '../components/layout/AppHeader.vue'
import { login, forgotPassword } from '../services/auth'
import { setAuth } from '../composables/useAuth'
import type { LoginPayload } from '../types/auth'

const router = useRouter()
const route = useRoute()

const form = reactive<LoginPayload>({
  email: '',
  password: ''
})

const loading = ref(false)
const forgotLoading = ref(false)
const errorMessage = ref('')
const successMessage = ref(
  typeof route.query.message === 'string' ? route.query.message : ''
)
const forgotMessage = ref('')
const isFormValid = computed(
  () => form.email.trim().length > 0 && form.password.trim().length > 0
)
const touched = reactive({
  email: false,
  password: false
})

watch(
  () => route.query.message,
  (message) => {
    successMessage.value = typeof message === 'string' ? message : ''
  },
  { immediate: true }
)

const handleSubmit = async () => {
  touched.email = true
  touched.password = true

  if (!isFormValid.value) {
    return
  }

  loading.value = true
  errorMessage.value = ''
  successMessage.value = ''
  forgotMessage.value = ''

  const response = await login(form)

  loading.value = false

  if (response.success) {
    if (response.token) {
      const stores = response.stores ?? null
      const autoStoreId = stores?.length === 1 ? stores[0].id : null

      setAuth({
        token: response.token,
        tokenType: response.tokenType,
        expiresIn: response.expiresIn,
        userType: response.userType,
        tenantId: response.tenantId ?? null,
        storeId: autoStoreId,
        stores,
      })
    }

    successMessage.value = response.message
    setTimeout(() => {
      if (response.userType === 'BUSINESS') {
        const stores = response.stores ?? null
        const destination = stores && stores.length > 1 ? '/select-store' : '/dashboard'
        router.push(destination)
      } else {
        router.push('/home')
      }
    }, 300)
    return
  }

  errorMessage.value = response.message || 'Login failed. Please try again.'
}

const handleForgotPassword = async () => {
  touched.email = true

  if (!form.email.trim()) {
    errorMessage.value = 'Please enter your email to reset your password.'
    return
  }

  forgotLoading.value = true
  errorMessage.value = ''
  forgotMessage.value = ''
  successMessage.value = ''

  const response = await forgotPassword(form.email.trim())

  forgotLoading.value = false

  if (response.success) {
    forgotMessage.value =
      response.message || 'Reset link sent. Check your email.'
    return
  }

  errorMessage.value = response.message || 'Request failed. Please try again.'
}
</script>
