import { createRouter, createWebHistory } from 'vue-router'
import StoreListView from '../views/StoreListView.vue'
import SavedView from '../views/SavedView.vue'
import ProfileView from '../views/ProfileView.vue'
import SignupView from '../views/SignupView.vue'
import LoginView from '../views/LoginView.vue'
import VerifyEmailView from '../views/VerifyEmailView.vue'
import ResetPasswordView from '../views/ResetPasswordView.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'StoreList',
      component: StoreListView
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
    }
  ]
})

export default router
