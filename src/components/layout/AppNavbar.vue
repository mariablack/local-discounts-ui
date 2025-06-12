<template>
  <div class="app-navbar">
    <div 
      v-for="item in navItems" 
      :key="item.name"
      class="nav-item"
      :class="{ active: item.active }"
      @click="handleNavClick(item)"
    >
      <component :is="item.icon" class="nav-icon" />
      <span>{{ item.name }}</span>
    </div>
  </div>
</template>

<script>
import { HomeIcon, ShoppingCartIcon, UserIcon } from '../icons/index.js'

export default {
  name: 'AppNavbar',
  components: {
    HomeIcon,
    ShoppingCartIcon,
    UserIcon
  },
  data() {
    return {
      navItems: [
        { name: 'Home', icon: 'HomeIcon', active: true },
        { name: 'Saved', icon: 'ShoppingCartIcon', active: false },
        { name: 'Profile', icon: 'UserIcon', active: false }
      ]
    }
  },
  methods: {
    handleNavClick(item) {
      // Reset all items
      this.navItems.forEach(navItem => navItem.active = false)
      // Set clicked item as active
      item.active = true
      // Emit navigation event
      this.$emit('navigate', item.name.toLowerCase())
    }
  }
}
</script>

<style scoped>
.app-navbar {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  background-color: white;
  display: flex;
  justify-content: space-around;
  padding: 12px 0;
  box-shadow: 0 -2px 10px rgba(0,0,0,0.1);
}

.nav-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  font-size: 12px;
  color: #666;
  cursor: pointer;
  transition: color 0.2s;
}

.nav-item.active {
  color: var(--primary-color);
}

.nav-icon {
  margin-bottom: 4px;
  width: 24px;
  height: 24px;
}
</style>