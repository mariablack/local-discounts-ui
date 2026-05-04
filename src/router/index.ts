import { createRouter, createWebHistory } from 'vue-router'
import StoreListView from '../views/StoreListView.vue'
import SavedView from '../views/SavedView.vue'
import ProfileView from '../views/ProfileView.vue'
import SignupView from '../views/SignupView.vue'
import LoginView from '../views/LoginView.vue'
import VerifyEmailView from '../views/VerifyEmailView.vue'
import ResetPasswordView from '../views/ResetPasswordView.vue'
import CustomerHomeView from '../views/CustomerHomeView.vue'
import BusinessDashboardView from '../views/BusinessDashboardView.vue'
import SelectStoreView from '../views/SelectStoreView.vue'
import BusinessRegisterView from '../views/BusinessRegisterView.vue'
import { useAuth } from '../composables/useAuth'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'StoreList',
      component: StoreListView
    },
    {
      path: '/home',
      name: 'CustomerHome',
      component: CustomerHomeView,
      meta: { requiresAuth: true }
    },
    {
      path: '/dashboard',
      name: 'BusinessDashboard',
      component: BusinessDashboardView,
      meta: { requiresAuth: true }
    },
    {
      path: '/select-store',
      name: 'SelectStore',
      component: SelectStoreView,
      meta: { requiresAuth: true }
    },
    {
      path: '/saved',
      name: 'Saved',
      component: SavedView
    },
    {
      path: '/profile',
      name: 'Profile',
      component: ProfileView
    },
    {
      path: '/signup',
      name: 'Signup',
      component: SignupView
    },
    {
      path: '/login',
      name: 'Login',
      component: LoginView
    },
    {
      path: '/verify-email',
      name: 'VerifyEmail',
      component: VerifyEmailView
    },
    {
      path: '/reset-password',
      name: 'ResetPassword',
      component: ResetPasswordView
    },
    {
      path: '/business/register',
      name: 'BusinessRegister',
      component: BusinessRegisterView
    }
  ]
})

router.beforeEach((to) => {
  if (to.meta.requiresAuth && !useAuth().isAuthenticated.value) {
    return { name: 'Login', query: { redirect: to.fullPath } }
  }
})

export default router
