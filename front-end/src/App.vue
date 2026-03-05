<template>
  <router-view />
</template>

<script setup lang="ts">
import { onMounted } from 'vue';
import { useAuthStore } from './stores/auth';

const authStore = useAuthStore();

onMounted(() => {
  // Initialize auth state from localStorage on app mount
  authStore.initializeAuth();
});
</script>

<style lang="scss">
@import './css/app.scss';
</style>
