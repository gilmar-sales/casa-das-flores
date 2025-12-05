<template>
  <div class="relative">
    <q-badge
      v-if="content"
      floating
      color="red"
      rounded
      :label="content"
      class="badge-custom"
    />
    <slot />
  </div>
</template>

<script setup lang="ts">
defineProps<{
  content?: string | number;
}>();
</script>

<style scoped lang="scss">
.badge-custom {
  top: 0;
  left: 0;
  font-size: 0.75rem;
}
</style>
