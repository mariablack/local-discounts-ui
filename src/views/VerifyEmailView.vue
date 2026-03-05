<template>
  <div class="min-h-screen bg-slate-50">
    <AppHeader title="Verify Email" />

    <main
      class="mx-auto flex max-w-md flex-col items-center px-4 py-10 text-center"
    >
      <LoadingSpinner v-if="loading" />

      <template v-else-if="errorMessage">
        <p class="text-sm text-rose-600">
          {{ errorMessage }}
        </p>
        <p class="mt-2 text-sm text-slate-600">
          Didin't recieve any email yet.
          <button
            type="button"
            class="font-semibold text-slate-900 underline disabled:cursor-not-allowed disabled:text-slate-400"
            :disabled="resendLoading || !pendingEmail"
            @click="handleResendVerification"
          >
            {{ resendLoading ? "Resending..." : "Resend verification" }}
          </button>
        </p>
      </template>
    </main>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import AppHeader from "../components/layout/AppHeader.vue";
import LoadingSpinner from "../components/ui/LoadingSpinner.vue";
import { resendVerificationMail, verifyEmail } from "../services/auth";

const route = useRoute();
const router = useRouter();

const loading = ref(true);
const errorMessage = ref("");
const resendLoading = ref(false);
const pendingEmail = ref("");

onMounted(async () => {
  if (typeof window !== "undefined") {
    pendingEmail.value =
      window.localStorage.getItem("pending_verification_email")?.trim() || "";
  }

  const tokenParam = route.query.token;
  const token = typeof tokenParam === "string" ? tokenParam : "";

  if (!token) {
    loading.value = false;
    errorMessage.value = "Verification failed. Try to sign up again";
    return;
  }

  const response = await verifyEmail(token);
  loading.value = false;

  if (response.success) {
    router.replace({
      path: "/login",
      query: { message: "Email is verified" },
    });
    return;
  }

  errorMessage.value = "Verification failed. Try to sign up again";
});

const handleResendVerification = async () => {
  if (!pendingEmail.value) {
    errorMessage.value = "Verification failed. Try to sign up again";
    return;
  }

  resendLoading.value = true;
  const response = await resendVerificationMail(pendingEmail.value);
  resendLoading.value = false;

  if (response.success) {
    router.replace({
      path: "/login",
      query: { message: "Verification email resent" },
    });
    return;
  }

  errorMessage.value =
    response.message || "Failed to resend verification email.";
};
</script>
