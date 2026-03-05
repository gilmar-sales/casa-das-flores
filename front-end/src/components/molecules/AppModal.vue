<template>
  <q-dialog
    :model-value="modelValue"
    @update:model-value="$emit('update:modelValue', $event)"
    :persistent="persistent"
    :maximized="maximized"
  >
    <q-card :style="{ width: width, maxWidth: maxWidth }">
      <q-card-section v-if="title" class="row items-center q-pb-none">
        <div class="text-h6">{{ title }}</div>
        <q-space />
        <q-btn icon="close" flat round dense v-close-popup />
      </q-card-section>

      <q-card-section>
        <slot />
      </q-card-section>

      <q-card-actions v-if="$slots.actions" align="right">
        <slot name="actions" />
      </q-card-actions>
    </q-card>
  </q-dialog>
</template>

<script setup lang="ts">
interface Props {
  modelValue: boolean;
  title?: string;
  persistent?: boolean;
  maximized?: boolean;
  width?: string;
  maxWidth?: string;
}

withDefaults(defineProps<Props>(), {
  persistent: false,
  maximized: false,
  width: '500px',
  maxWidth: '90vw'
});

defineEmits<{
  'update:modelValue': [value: boolean];
}>();
</script>
