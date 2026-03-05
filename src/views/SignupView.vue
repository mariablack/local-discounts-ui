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
            <label
              class="text-xs font-semibold uppercase tracking-wide text-slate-500"
              >Username</label
            >
            <input
              v-model.trim="form.username"
              type="text"
              autocomplete="username"
              required
              @blur="touched.username = true"
              class="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
              placeholder="myuser"
            />
            <p
              v-if="touched.username && usernameErrorMessage"
              class="text-xs text-rose-600"
            >
              {{ usernameErrorMessage }}
            </p>
          </div>

          <div class="space-y-2">
            <label
              class="text-xs font-semibold uppercase tracking-wide text-slate-500"
              >Email</label
            >
            <input
              v-model.trim="form.email"
              type="email"
              autocomplete="email"
              required
              @blur="touched.email = true"
              class="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
              placeholder="mail@home.com"
            />
            <p
              v-if="touched.email && emailErrorMessage"
              class="text-xs text-rose-600"
            >
              {{ emailErrorMessage }}
            </p>
          </div>

          <div class="space-y-2">
            <label
              class="text-xs font-semibold uppercase tracking-wide text-slate-500"
              >Password</label
            >
            <input
              v-model.trim="form.password"
              type="password"
              autocomplete="new-password"
              required
              @blur="touched.password = true"
              class="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
              placeholder="mypass"
            />
            <p
              v-if="touched.password && passwordErrorMessage"
              class="text-xs text-rose-600"
            >
              {{ passwordErrorMessage }}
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
            {{ loading ? "Creating..." : "Create account" }}
          </button>
        </form>

        <p v-if="errorMessage" class="mt-4 text-sm text-rose-600">
          {{ errorMessage }}
        </p>
        <template v-else-if="successMessage">
          <p class="mt-4 text-sm text-emerald-600">
            {{ successMessage }}
          </p>
          <p class="mt-2 text-sm text-slate-600">
            Didin't recieve any email yet.
            <button
              type="button"
              class="font-semibold text-slate-900 underline disabled:cursor-not-allowed disabled:text-slate-400"
              :disabled="resendLoading"
              @click="handleResendVerification"
            >
              {{ resendLoading ? "Resending..." : "Resend verification" }}
            </button>
          </p>
          <p v-if="resendSuccessMessage" class="mt-2 text-sm text-emerald-600">
            {{ resendSuccessMessage }}
          </p>
        </template>
      </div>

      <div class="text-center text-sm text-slate-500">
        Already have an account?
        <RouterLink class="font-semibold text-slate-900" to="/login"
          >Log in</RouterLink
        >
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import { computed, reactive, ref } from "vue";
import { RouterLink } from "vue-router";
import AppHeader from "../components/layout/AppHeader.vue";
import { resendVerificationMail, signup } from "../services/auth";
import type { SignupPayload } from "../types/auth";

const form = reactive<SignupPayload>({
  username: "",
  email: "",
  password: "",
});

const loading = ref(false);
const resendLoading = ref(false);
const errorMessage = ref("");
const successMessage = ref("");
const resendSuccessMessage = ref("");

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const usernameErrorMessage = computed(() => {
  if (!form.username.trim()) return "Username is required.";
  if (form.username.trim().length < 3)
    return "Username must be at least 3 characters.";
  return "";
});
const emailErrorMessage = computed(() => {
  const email = form.email.trim();
  if (!email) return "Email is required.";
  if (!emailPattern.test(email)) return "Enter a valid email address.";
  return "";
});
const passwordErrorMessage = computed(() => {
  if (!form.password.trim()) return "Password is required.";
  if (form.password.trim().length < 5)
    return "Password must be at least 5 characters.";
  return "";
});

const isFormValid = computed(
  () =>
    !usernameErrorMessage.value &&
    !emailErrorMessage.value &&
    !passwordErrorMessage.value,
);
const touched = reactive({
  username: false,
  email: false,
  password: false,
});

const handleSubmit = async () => {
  touched.username = true;
  touched.email = true;
  touched.password = true;

  if (!isFormValid.value) {
    return;
  }

  loading.value = true;
  errorMessage.value = "";
  successMessage.value = "";
  resendSuccessMessage.value = "";

  const response = await signup(form);

  loading.value = false;

  if (response.success) {
    if (typeof window !== "undefined") {
      window.localStorage.setItem(
        "pending_verification_email",
        form.email.trim(),
      );
    }
    successMessage.value =
      "Please check you email and verify your main address";
    return;
  }

  errorMessage.value =
    response.message || "There was an issue on registration.";
};

const handleResendVerification = async () => {
  const email = form.email.trim();
  if (!email) {
    errorMessage.value = "Email is required to resend verification.";
    return;
  }

  resendLoading.value = true;
  errorMessage.value = "";
  resendSuccessMessage.value = "";
  const response = await resendVerificationMail(email);
  resendLoading.value = false;

  if (response.success) {
    resendSuccessMessage.value = "Verification email sent";
    return;
  }

  errorMessage.value =
    response.message || "Failed to resend verification email.";
};
</script>
