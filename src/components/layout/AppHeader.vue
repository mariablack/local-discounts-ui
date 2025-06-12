<template>
  <div class="app-header">
    <h1>{{ title }}</h1>
  </div>
</template>

<script>
export default {
  name: 'AppHeader',
  props: {
    title: {
      type: String,
      required: true
    }
  }
}
</script>

<style scoped>
.app-header {
  background-color: var(--primary-color);
  color: white;
  padding: 16px;
  position: sticky;
  top: 0;
  z-index: 10;
  box-shadow: var(--shadow);
}

.app-header h1 {
  margin: 0;
  font-size: 1.5rem;
}
</style>