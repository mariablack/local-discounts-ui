<template>
  <div class="min-h-screen bg-slate-50">
    <AppHeader title="Verify Email" />

    <main class="mx-auto flex max-w-md flex-col items-center px-4 py-10 text-center">
      <LoadingSpinner v-if="loading" />

      <p v-else-if="errorMessage" class="text-sm text-rose-600">
        {{ errorMessage }}
      </p>
    </main>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import AppHeader from "../components/layout/AppHeader.vue";
import LoadingSpinner from "../components/ui/LoadingSpinner.vue";
import { verifyEmail } from "../services/auth";

const route = useRoute();
const router = useRouter();

const loading = ref(true);
const errorMessage = ref("");

onMounted(async () => {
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
</script>
