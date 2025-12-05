<template>
  <q-btn
    round
    :icon="icon"
    :loading="loading"
    :outline="outlined"
    :color="outlined ? 'white' : 'positive'"
    :text-color="outlined ? 'grey-7' : 'white'"
    :class="['circle-button', { 'circle-button--outlined': outlined }]"
    :disable="disabled"
    @click="handleClick"
  />
</template>

<script setup lang="ts">
interface Props {
  icon: string;
  loading?: boolean;
  outlined?: boolean;
  disabled?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  loading: false,
  outlined: false,
  disabled: false
});

const emit = defineEmits<{
  click: [event: MouseEvent];
}>();

const handleClick = (event: MouseEvent) => {
  if (!props.disabled && !props.loading) {
    emit('click', event);
  }
};
</script>

<style scoped lang="scss">
.circle-button {
  padding: 8px;

  &--outlined {
    border: 1px solid $grey-4;
  }
}
</style>
