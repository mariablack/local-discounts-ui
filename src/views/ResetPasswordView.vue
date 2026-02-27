<template>
  <div class="min-h-screen bg-slate-50">
    <AppHeader title="Reset Password" />

    <main class="mx-auto flex max-w-md flex-col gap-6 px-4 py-10">
      <div class="rounded-2xl bg-white p-6 shadow-sm">
        <h2 class="text-lg font-semibold text-slate-900">Set a new password</h2>
        <p class="mt-1 text-sm text-slate-500">
          Enter your new password to regain access to your account.
        </p>

        <p v-if="tokenError" class="mt-4 text-sm text-rose-600">
          {{ tokenError }}
        </p>

        <form class="mt-6 space-y-4" @submit.prevent="handleSubmit">
          <div class="space-y-2">
            <label class="text-xs font-semibold uppercase tracking-wide text-slate-500">
              New password
            </label>
            <input
              v-model.trim="newPassword"
              type="password"
              autocomplete="new-password"
              required
              @blur="touched.newPassword = true"
              class="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
              placeholder="New secure password"
              :disabled="!!tokenError || loading"
            />
            <p v-if="touched.newPassword && !newPassword.trim()" class="text-xs text-rose-600">
              New password is required.
            </p>
          </div>

          <div class="space-y-2">
            <label class="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Confirm new password
            </label>
            <input
              v-model.trim="confirmPassword"
              type="password"
              autocomplete="new-password"
              required
              @blur="touched.confirmPassword = true"
              class="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
              placeholder="Repeat new password"
              :disabled="!!tokenError || loading"
            />
            <p
              v-if="touched.confirmPassword && !confirmPassword.trim()"
              class="text-xs text-rose-600"
            >
              Confirmation is required.
            </p>
            <p v-else-if="touched.confirmPassword && !passwordsMatch" class="text-xs text-rose-600">
              Passwords must match.
            </p>
          </div>

          <button
            type="submit"
            class="w-full rounded-xl px-4 py-3 text-sm font-semibold uppercase tracking-wide text-white transition"
            :class="
              loading || !isFormValid || !!tokenError
                ? 'cursor-not-allowed bg-slate-400'
                : 'bg-slate-900 hover:bg-slate-800'
            "
            :disabled="loading || !isFormValid || !!tokenError"
          >
            {{ loading ? 'Updating...' : 'Reset password' }}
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
        Remembered your password?
        <RouterLink class="font-semibold text-slate-900" to="/login">Log in</RouterLink>
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { useRoute, useRouter, RouterLink } from 'vue-router'
import AppHeader from '../components/layout/AppHeader.vue'
import { resetPassword } from '../services/auth'

const route = useRoute()
const router = useRouter()

const tokenParam = route.query.token
const token = typeof tokenParam === 'string' ? tokenParam : ''

const tokenError = ref(
  token ? '' : 'Reset link is missing or invalid. Open the link from your email.'
)
const newPassword = ref('')
const confirmPassword = ref('')
const touched = reactive({
  newPassword: false,
  confirmPassword: false
})
const loading = ref(false)
const errorMessage = ref('')
const successMessage = ref('')

const passwordsMatch = computed(
  () =>
    newPassword.value.trim().length > 0 &&
    newPassword.value.trim() === confirmPassword.value.trim()
)
const isFormValid = computed(
  () => newPassword.value.trim().length > 0 && passwordsMatch.value
)

const handleSubmit = async () => {
  touched.newPassword = true
  touched.confirmPassword = true

  if (!isFormValid.value || tokenError.value) {
    return
  }

  loading.value = true
  errorMessage.value = ''
  successMessage.value = ''

  const response = await resetPassword(token, newPassword.value.trim())

  loading.value = false

  if (response.success) {
    successMessage.value = response.message || 'Password reset successfully.'
    setTimeout(() => {
      router.push({
        path: '/login',
        query: { message: 'Password reset successfully. Please log in.' }
      })
    }, 400)
    return
  }

  errorMessage.value = response.message || 'Password reset failed. Please try again.'
}
</script>
