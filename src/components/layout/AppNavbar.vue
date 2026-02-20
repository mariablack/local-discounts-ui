<template>
  <nav class="fixed bottom-0 left-0 right-0 z-20 border-t border-slate-200 bg-white/95 px-6 py-3 backdrop-blur">
    <div class="mx-auto flex max-w-5xl items-center justify-between">
      <button
        v-for="item in navItems"
        :key="item.name"
        class="flex flex-col items-center gap-1 text-xs font-semibold uppercase tracking-wide transition"
        :class="isActive(item) ? 'text-slate-900' : 'text-slate-400 hover:text-slate-600'"
        @click="handleNavClick(item)"
      >
        <component :is="item.icon" class="h-5 w-5" />
        <span>{{ item.name }}</span>
      </button>
    </div>
  </nav>
</template>

<script setup lang="ts">
import type { Component } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { NAV_ITEMS } from '../../utils/constants'
import { HomeIcon, ShoppingCartIcon, UserIcon } from '../icons'

const iconMap = {
  HomeIcon,
  ShoppingCartIcon,
  UserIcon
} satisfies Record<(typeof NAV_ITEMS)[number]['icon'], Component>

type NavItem = (typeof NAV_ITEMS)[number] & { icon: Component }

const navItems: NavItem[] = NAV_ITEMS.map((item) => ({
  ...item,
  icon: iconMap[item.icon]
}))

const route = useRoute()
const router = useRouter()

const isActive = (item: NavItem) => route.path === item.route

const handleNavClick = (item: NavItem) => {
  if (route.path !== item.route) {
    router.push(item.route)
  }
}
</script>
