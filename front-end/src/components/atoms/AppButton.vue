<template>
  <q-btn
    :label="text"
    :loading="loading"
    :outline="outlined"
    :rounded="rounded"
    :color="outlined ? 'white' : 'positive'"
    :text-color="outlined ? 'positive' : 'white'"
    :class="[
      'app-button',
      {
        'app-button--outlined': outlined,
        'app-button--rounded': rounded
      }
    ]"
    :disable="disabled"
    @click="handleClick"
  >
    <template #default>
      <div class="row items-center no-wrap q-gutter-sm">
        <q-icon v-if="icon" :name="icon" :class="{ 'q-mr-xs': text }" />
        <span v-if="text">{{ text }}</span>
      </div>
    </template>
  </q-btn>
</template>

<script setup lang="ts">
interface Props {
  text?: string;
  icon?: string;
  loading?: boolean;
  outlined?: boolean;
  rounded?: boolean;
  disabled?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  loading: false,
  outlined: false,
  rounded: true,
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
.app-button {
  font-weight: 500;
  padding: 8px 16px;

  &--outlined {
    border: 2px solid $positive;

    &:hover {
      border-color: darken($positive, 10%);
    }
  }

  &--rounded {
    border-radius: 6px;
  }
}
</style>
