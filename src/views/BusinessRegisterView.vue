<template>
  <div class="min-h-screen bg-slate-50">
    <AppHeader title="Register Your Business" />

    <main class="mx-auto flex max-w-md flex-col gap-6 px-4 py-10">
      <div class="rounded-2xl bg-white p-6 shadow-sm">
        <h2 class="text-lg font-semibold text-slate-900">Business registration</h2>
        <p class="mt-1 text-sm text-slate-500">
          Create a business account to start offering discounts on the platform.
        </p>

        <template v-if="!registered">
          <form class="mt-6 space-y-4" @submit.prevent="handleSubmit">
            <div class="space-y-2">
              <label class="text-xs font-semibold uppercase tracking-wide text-slate-500">Business name</label>
              <input
                v-model.trim="form.businessName"
                type="text"
                required
                @blur="touched.businessName = true"
                class="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
                placeholder="Charis Business"
              />
              <p v-if="touched.businessName && !form.businessName" class="text-xs text-rose-600">
                Business name is required.
              </p>
            </div>

            <div class="space-y-2">
              <label class="text-xs font-semibold uppercase tracking-wide text-slate-500">Owner email</label>
              <input
                v-model.trim="form.ownerEmail"
                type="email"
                autocomplete="email"
                required
                @blur="touched.ownerEmail = true"
                class="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
                placeholder="owner@business.com"
              />
              <p v-if="touched.ownerEmail && ownerEmailError" class="text-xs text-rose-600">
                {{ ownerEmailError }}
              </p>
            </div>

            <div class="space-y-2">
              <label class="text-xs font-semibold uppercase tracking-wide text-slate-500">Subdomain</label>
              <div class="flex items-center rounded-xl border border-slate-200 focus-within:border-slate-400 focus-within:ring-2 focus-within:ring-slate-200">
                <input
                  v-model.trim="form.subdomain"
                  type="text"
                  required
                  @blur="touched.subdomain = true"
                  class="min-w-0 flex-1 rounded-l-xl px-4 py-3 text-sm outline-none"
                  placeholder="mybusiness"
                />
                <span class="rounded-r-xl bg-slate-100 px-3 py-3 text-sm text-slate-500">.localdeals.com</span>
              </div>
              <p v-if="touched.subdomain && subdomainError" class="text-xs text-rose-600">
                {{ subdomainError }}
              </p>
            </div>

            <div class="space-y-2">
              <label class="text-xs font-semibold uppercase tracking-wide text-slate-500">Username</label>
              <input
                v-model.trim="form.ownerUsername"
                type="text"
                autocomplete="username"
                required
                @blur="touched.ownerUsername = true"
                class="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
                placeholder="myusername"
              />
              <p v-if="touched.ownerUsername && usernameError" class="text-xs text-rose-600">
                {{ usernameError }}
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
                placeholder="securepassword"
              />
              <p v-if="touched.password && passwordError" class="text-xs text-rose-600">
                {{ passwordError }}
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
              {{ loading ? 'Registering...' : 'Register business' }}
            </button>
          </form>

          <p v-if="errorMessage" class="mt-4 text-sm text-rose-600">
            {{ errorMessage }}
          </p>
        </template>

        <div v-else class="mt-6 space-y-4">
          <div class="rounded-xl bg-emerald-50 p-4">
            <p class="text-sm font-semibold text-emerald-800">Registration successful!</p>
            <p class="mt-1 text-sm text-emerald-700">
              A verification email has been sent to <strong>{{ registeredEmail }}</strong>.
              Please check your inbox and verify your account before logging in.
            </p>
          </div>
          <div class="rounded-xl bg-slate-50 px-4 py-3 text-sm text-slate-600">
            Your subdomain: <strong class="text-slate-900">{{ registeredSubdomain }}.localdeals.com</strong>
          </div>
          <RouterLink
            to="/login"
            class="block w-full rounded-xl bg-slate-900 px-4 py-3 text-center text-sm font-semibold uppercase tracking-wide text-white transition hover:bg-slate-800"
          >
            Go to login
          </RouterLink>
        </div>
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
import { registerTenant } from '../services/auth'
import type { TenantRegisterPayload } from '../types/auth'

const form = reactive<TenantRegisterPayload>({
  businessName: '',
  ownerEmail: '',
  subdomain: '',
  ownerUsername: '',
  password: '',
})

const touched = reactive({
  businessName: false,
  ownerEmail: false,
  subdomain: false,
  ownerUsername: false,
  password: false,
})

const loading = ref(false)
const errorMessage = ref('')
const registered = ref(false)
const registeredEmail = ref('')
const registeredSubdomain = ref('')

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const subdomainPattern = /^[a-z0-9-]+$/

const ownerEmailError = computed(() => {
  if (!form.ownerEmail) return 'Email is required.'
  if (!emailPattern.test(form.ownerEmail)) return 'Enter a valid email address.'
  return ''
})

const subdomainError = computed(() => {
  if (!form.subdomain) return 'Subdomain is required.'
  if (!subdomainPattern.test(form.subdomain)) return 'Only lowercase letters, numbers, and hyphens allowed.'
  if (form.subdomain.length < 3) return 'Subdomain must be at least 3 characters.'
  return ''
})

const usernameError = computed(() => {
  if (!form.ownerUsername) return 'Username is required.'
  if (form.ownerUsername.length < 3) return 'Username must be at least 3 characters.'
  return ''
})

const passwordError = computed(() => {
  if (!form.password) return 'Password is required.'
  if (form.password.length < 5) return 'Password must be at least 5 characters.'
  return ''
})

const isFormValid = computed(
  () =>
    form.businessName.length > 0 &&
    !ownerEmailError.value &&
    !subdomainError.value &&
    !usernameError.value &&
    !passwordError.value,
)

const handleSubmit = async () => {
  touched.businessName = true
  touched.ownerEmail = true
  touched.subdomain = true
  touched.ownerUsername = true
  touched.password = true

  if (!isFormValid.value) return

  loading.value = true
  errorMessage.value = ''

  const response = await registerTenant(form)

  loading.value = false

  if (response.success) {
    registeredEmail.value = response.verificationEmailSent ?? form.ownerEmail
    registeredSubdomain.value = response.subdomain ?? form.subdomain
    registered.value = true
    return
  }

  errorMessage.value = response.message || 'Registration failed. Please try again.'
}
</script>
