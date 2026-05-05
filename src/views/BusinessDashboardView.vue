<template>
  <div class="min-h-screen bg-slate-50">
    <AppHeader title="Business Dashboard" />

    <main class="mx-auto max-w-3xl space-y-6 px-4 py-10">
      <!-- Active store banner -->
      <div v-if="activeStore" class="flex items-center justify-between rounded-2xl bg-white px-6 py-4 shadow-sm">
        <div>
          <p class="text-xs font-semibold uppercase tracking-wide text-slate-400">Active store</p>
          <p class="mt-0.5 text-base font-semibold text-slate-900">{{ activeStore.name }}</p>
        </div>
        <RouterLink
          v-if="stores && stores.length > 1"
          to="/select-store"
          class="rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600 transition hover:bg-slate-50"
        >
          Switch store
        </RouterLink>
      </div>

      <!-- Stats -->
      <div class="grid grid-cols-3 gap-4">
        <div class="flex flex-col gap-1 rounded-2xl bg-white p-5 shadow-sm">
          <span class="text-2xl font-bold text-slate-900">0</span>
          <span class="text-xs uppercase tracking-wide text-slate-500">Active discounts</span>
        </div>
        <div class="flex flex-col gap-1 rounded-2xl bg-white p-5 shadow-sm">
          <span class="text-2xl font-bold text-slate-900">0</span>
          <span class="text-xs uppercase tracking-wide text-slate-500">Pending orders</span>
        </div>
        <div class="flex flex-col gap-1 rounded-2xl bg-white p-5 shadow-sm">
          <span class="text-2xl font-bold text-slate-900">0</span>
          <span class="text-xs uppercase tracking-wide text-slate-500">Customers</span>
        </div>
      </div>

      <!-- No store CTA -->
      <div v-if="!showForm && stores !== null && stores.length === 0" class="rounded-2xl bg-white p-6 shadow-sm">
        <h3 class="text-sm font-semibold uppercase tracking-wide text-slate-700">Your stores</h3>
        <p class="mt-2 text-sm text-slate-400">You have no stores yet. Create one to start adding discounts.</p>
        <button
          class="mt-4 rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800"
          @click="showForm = true"
        >
          Add new store
        </button>
      </div>

      <!-- Create store form -->
      <div v-if="showForm" class="rounded-2xl bg-white p-6 shadow-sm">
        <div class="flex items-center justify-between">
          <h3 class="text-sm font-semibold uppercase tracking-wide text-slate-700">New store</h3>
          <button class="text-sm text-slate-400 hover:text-slate-600" @click="cancelForm">Cancel</button>
        </div>

        <form class="mt-6 space-y-4" @submit.prevent="handleCreateStore">
          <div class="space-y-2">
            <label class="text-xs font-semibold uppercase tracking-wide text-slate-500">Store name</label>
            <input
              v-model.trim="form.name"
              type="text"
              required
              @blur="touched.name = true"
              class="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
              placeholder="Local Coffee Shop"
            />
            <p v-if="touched.name && !form.name" class="text-xs text-rose-600">Store name is required.</p>
          </div>

          <div class="space-y-2">
            <label class="text-xs font-semibold uppercase tracking-wide text-slate-500">Description</label>
            <textarea
              v-model.trim="form.description"
              rows="3"
              @blur="touched.description = true"
              class="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
              placeholder="A cozy neighborhood coffee shop…"
            />
          </div>

          <div class="grid grid-cols-2 gap-4">
            <div class="space-y-2">
              <label class="text-xs font-semibold uppercase tracking-wide text-slate-500">Phone number</label>
              <input
                v-model.trim="form.phoneNumber"
                type="tel"
                @blur="touched.phoneNumber = true"
                class="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
                placeholder="+1-555-123-4567"
              />
            </div>
            <div class="space-y-2">
              <label class="text-xs font-semibold uppercase tracking-wide text-slate-500">Address</label>
              <input
                v-model.trim="form.address"
                type="text"
                required
                @blur="touched.address = true"
                class="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
                placeholder="123 Main Street"
              />
              <p v-if="touched.address && !form.address" class="text-xs text-rose-600">Address is required.</p>
            </div>
          </div>

          <div class="grid grid-cols-3 gap-4">
            <div class="space-y-2">
              <label class="text-xs font-semibold uppercase tracking-wide text-slate-500">City</label>
              <input
                v-model.trim="form.city"
                type="text"
                required
                @blur="touched.city = true"
                class="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
                placeholder="New York"
              />
              <p v-if="touched.city && !form.city" class="text-xs text-rose-600">City is required.</p>
            </div>
            <div class="space-y-2">
              <label class="text-xs font-semibold uppercase tracking-wide text-slate-500">Postal code</label>
              <input
                v-model.trim="form.postalcode"
                type="text"
                @blur="touched.postalcode = true"
                class="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
                placeholder="10001"
              />
            </div>
            <div class="space-y-2">
              <label class="text-xs font-semibold uppercase tracking-wide text-slate-500">Country</label>
              <input
                v-model.trim="form.country"
                type="text"
                @blur="touched.country = true"
                class="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
                placeholder="United States"
              />
            </div>
          </div>

          <div class="grid grid-cols-2 gap-4">
            <div class="space-y-2">
              <label class="text-xs font-semibold uppercase tracking-wide text-slate-500">Latitude</label>
              <input
                v-model.number="form.lat"
                type="number"
                step="any"
                class="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
                placeholder="40.7128"
              />
            </div>
            <div class="space-y-2">
              <label class="text-xs font-semibold uppercase tracking-wide text-slate-500">Longitude</label>
              <input
                v-model.number="form.lng"
                type="number"
                step="any"
                class="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
                placeholder="-74.006"
              />
            </div>
          </div>

          <p v-if="errorMessage" class="text-sm text-rose-600">{{ errorMessage }}</p>

          <div class="flex gap-3 pt-2">
            <button
              type="submit"
              class="rounded-xl px-5 py-2.5 text-sm font-semibold uppercase tracking-wide text-white transition"
              :class="loading || !isFormValid ? 'cursor-not-allowed bg-slate-400' : 'bg-slate-900 hover:bg-slate-800'"
              :disabled="loading || !isFormValid"
            >
              {{ loading ? 'Creating...' : 'Create store' }}
            </button>
            <button
              type="button"
              class="rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
              @click="cancelForm"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>

      <!-- Success -->
      <div v-if="successMessage" class="rounded-2xl bg-emerald-50 p-4 shadow-sm">
        <p class="text-sm font-semibold text-emerald-800">{{ successMessage }}</p>
      </div>

      <!-- Stores list (when owner has stores) -->
      <div v-if="stores && stores.length > 0" class="rounded-2xl bg-white p-6 shadow-sm">
        <div class="flex items-center justify-between">
          <h3 class="text-sm font-semibold uppercase tracking-wide text-slate-700">Your stores</h3>
          <button
            class="rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition hover:bg-slate-800"
            @click="showForm = true"
          >
            Add new store
          </button>
        </div>
        <ul class="mt-4 divide-y divide-slate-100">
          <li v-for="store in stores" :key="store.id" class="py-3 text-sm text-slate-700">
            {{ store.name }}
          </li>
        </ul>
      </div>

      <!-- Invite employee -->
      <div class="rounded-2xl bg-white p-6 shadow-sm">
        <div class="flex items-center justify-between">
          <h3 class="text-sm font-semibold uppercase tracking-wide text-slate-700">Invite employee</h3>
          <button
            v-if="!showInviteForm"
            class="rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition hover:bg-slate-800"
            @click="showInviteForm = true"
          >
            Send invite
          </button>
        </div>

        <form v-if="showInviteForm" class="mt-5 space-y-4" @submit.prevent="handleSendInvitation">
          <div class="space-y-2">
            <label class="text-xs font-semibold uppercase tracking-wide text-slate-500">Email</label>
            <input
              v-model.trim="inviteForm.recipientEmail"
              type="email"
              required
              class="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
              placeholder="employee@example.com"
            />
          </div>

          <div class="grid grid-cols-2 gap-4">
            <div class="space-y-2">
              <label class="text-xs font-semibold uppercase tracking-wide text-slate-500">Role</label>
              <select
                v-model="inviteForm.roleToAssign"
                class="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
              >
                <option value="ROLE_BUSINESS_USER">Employee</option>
                <option value="ROLE_BUSINESS_OWNER">Manager</option>
              </select>
            </div>

            <div class="space-y-2">
              <label class="text-xs font-semibold uppercase tracking-wide text-slate-500">Store</label>
              <select
                v-model.number="inviteForm.storeId"
                class="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
              >
                <option v-for="store in stores" :key="store.id" :value="store.id">{{ store.name }}</option>
              </select>
            </div>
          </div>

          <p v-if="inviteError" class="text-sm text-rose-600">{{ inviteError }}</p>
          <p v-if="inviteSuccess" class="text-sm font-semibold text-emerald-700">{{ inviteSuccess }}</p>

          <div class="flex gap-3 pt-1">
            <button
              type="submit"
              class="rounded-xl px-5 py-2.5 text-sm font-semibold uppercase tracking-wide text-white transition"
              :class="inviteLoading || !inviteForm.recipientEmail ? 'cursor-not-allowed bg-slate-400' : 'bg-slate-900 hover:bg-slate-800'"
              :disabled="inviteLoading || !inviteForm.recipientEmail"
            >
              {{ inviteLoading ? 'Sending...' : 'Send invitation' }}
            </button>
            <button
              type="button"
              class="rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
              @click="cancelInviteForm"
            >
              Cancel
            </button>
          </div>
        </form>

        <p v-if="!showInviteForm" class="mt-2 text-sm text-slate-400">
          Send an invitation link to a new employee or manager.
        </p>
      </div>

      <!-- Recent activity -->
      <div class="rounded-2xl bg-white p-6 shadow-sm">
        <h3 class="mb-3 text-sm font-semibold uppercase tracking-wide text-slate-700">Recent activity</h3>
        <p class="text-sm text-slate-400">No activity yet.</p>
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { RouterLink } from 'vue-router'
import AppHeader from '../components/layout/AppHeader.vue'
import { useAuth } from '../composables/useAuth'
import { createStore, sendInvitation } from '../services/api'
import type { CreateStorePayload, InvitationType, SendInvitationPayload } from '../types/business'

const { tenantId, storeId, stores } = useAuth()

const activeStore = computed(() =>
  stores.value?.find((s) => s.id === storeId.value) ?? null,
)

const showForm = ref(false)
const loading = ref(false)
const errorMessage = ref('')
const successMessage = ref('')

const blankForm = (): CreateStorePayload => ({
  name: '',
  description: '',
  phoneNumber: '',
  address: '',
  postalcode: '',
  country: '',
  city: '',
  lat: null,
  lng: null,
  businessCategoryIds: [],
})

const form = reactive<CreateStorePayload>(blankForm())

const touched = reactive({
  name: false,
  description: false,
  phoneNumber: false,
  address: false,
  postalcode: false,
  country: false,
  city: false,
})

const isFormValid = computed(() => form.name.length > 0 && form.address.length > 0 && form.city.length > 0)

const cancelForm = () => {
  showForm.value = false
  errorMessage.value = ''
  Object.assign(form, blankForm())
  Object.keys(touched).forEach((k) => ((touched as Record<string, boolean>)[k] = false))
}

// Invite employee
const showInviteForm = ref(false)
const inviteLoading = ref(false)
const inviteError = ref('')
const inviteSuccess = ref('')

const blankInviteForm = (): SendInvitationPayload => ({
  recipientEmail: '',
  roleToAssign: 'ROLE_BUSINESS_USER' as InvitationType,
  storeId: storeId.value ?? 0,
  recipientType: 'BUSINESS_USER',
  maxUsers: 1
})

const inviteForm = reactive<SendInvitationPayload>(blankInviteForm())

const cancelInviteForm = () => {
  showInviteForm.value = false
  inviteError.value = ''
  inviteSuccess.value = ''
  Object.assign(inviteForm, blankInviteForm())
}

const handleSendInvitation = async () => {
  if (!tenantId.value || !inviteForm.recipientEmail || !inviteForm.storeId) return

  inviteLoading.value = true
  inviteError.value = ''
  inviteSuccess.value = ''

  const response = await sendInvitation(tenantId.value, { ...inviteForm })

  inviteLoading.value = false

  if (response.success) {
    inviteSuccess.value = 'Invitation sent successfully!'
    Object.assign(inviteForm, blankInviteForm())
    return
  }

  inviteError.value = response.message || 'Failed to send invitation. Please try again.'
}

const handleCreateStore = async () => {
  touched.name = true
  touched.address = true
  touched.city = true

  if (!isFormValid.value || !tenantId.value) return

  loading.value = true
  errorMessage.value = ''
  successMessage.value = ''

  const response = await createStore(tenantId.value, form)

  loading.value = false

  if (response.success) {
    successMessage.value = 'Store created successfully!'
    showForm.value = false
    Object.assign(form, blankForm())
    return
  }

  errorMessage.value = response.message || 'Failed to create store. Please try again.'
}
</script>
