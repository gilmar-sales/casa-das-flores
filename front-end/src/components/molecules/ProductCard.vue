<template>
  <q-card class="product-card" :class="{ 'skeleton-loading': loading }">
    <!-- Product Image -->
    <div class="product-image">
      <q-skeleton v-if="loading" height="224px" />
      <q-img
        v-else-if="product?.pictures?.length"
        :src="product.pictures[0].path"
        :ratio="16 / 9"
        spinner-color="positive"
      />
      <div v-else class="no-image">
        <q-icon name="no_photography" size="110px" color="grey-4" />
        <q-icon name="block" size="160px" color="grey-3" class="overlay-icon" />
      </div>
    </div>

    <!-- Product Name -->
    <q-card-section class="q-pt-md q-pb-none">
      <q-skeleton v-if="loading" type="text" width="80%" />
      <div v-else class="text-h6 text-weight-bold text-grey-8">
        {{ product?.name }}
      </div>
    </q-card-section>

    <!-- Product Description -->
    <q-card-section class="q-pt-sm product-description">
      <q-skeleton v-if="loading" type="text" />
      <q-skeleton v-if="loading" type="text" width="60%" />
      <div v-else class="text-grey-7">
        {{ product?.description }}
      </div>
    </q-card-section>

    <!-- Price and Actions -->
    <q-card-section class="row items-center justify-between q-pt-none">
      <div class="text-h5 text-weight-bold text-grey-8">
        <q-skeleton v-if="loading" type="text" width="100px" />
        <span v-else>
          {{ formatPrice(product?.unitPrice || 0) }}
        </span>
      </div>

      <div v-if="!loading" class="row q-gutter-xs">
        <!-- Wishlist Button -->
        <q-btn
          round
          flat
          icon="favorite_border"
          color="grey-7"
          size="sm"
          @click="addToWishlist"
        >
          <q-tooltip>Adicionar à lista de desejos</q-tooltip>
        </q-btn>

        <!-- Add/Remove from Bag -->
        <q-btn
          v-if="isInBag"
          round
          flat
          icon="remove_shopping_cart"
          color="negative"
          size="sm"
          :loading="bagLoading"
          @click="removeFromBag"
        >
          <q-tooltip>Remover da cesta</q-tooltip>
        </q-btn>
        <q-btn
          v-else
          round
          flat
          icon="add_shopping_cart"
          color="positive"
          size="sm"
          :loading="bagLoading"
          @click="addToBag"
        >
          <q-tooltip>Adicionar à cesta</q-tooltip>
        </q-btn>

        <!-- View Details -->
        <q-btn
          round
          flat
          icon="arrow_forward"
          color="positive"
          size="sm"
          :to="`/product/${product?.slug}`"
          @click="scrollToTop"
        >
          <q-tooltip>Visualizar</q-tooltip>
        </q-btn>
      </div>
    </q-card-section>
  </q-card>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { useShopBagStore } from '../../stores/shopBag';
import type { Product } from '../../types';

interface Props {
  product?: Product;
  loading?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  loading: false
});

const shopBagStore = useShopBagStore();
const bagLoading = ref(false);

const isInBag = computed(() => {
  return props.product ? shopBagStore.contains(props.product) : false;
});

const formatPrice = (price: number) => {
  return price.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  });
};

const addToBag = async () => {
  if (!props.product) return;
  bagLoading.value = true;
  await shopBagStore.pushItem(props.product);
  bagLoading.value = false;
};

const removeFromBag = async () => {
  if (!props.product) return;
  bagLoading.value = true;
  await shopBagStore.popItem(props.product);
  bagLoading.value = false;
};

const addToWishlist = () => {
  // TODO: Implement wishlist functionality
  console.log('Add to wishlist:', props.product?.name);
};

const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: 'auto' });
};
</script>

<style scoped lang="scss">
.product-card {
  height: 100%;
  display: flex;
  flex-direction: column;

  &.skeleton-loading {
    animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
  }
}

.product-image {
  position: relative;
  height: 224px;
  background-color: $grey-2;

  .no-image {
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;

    .overlay-icon {
      position: absolute;
    }
  }
}

.product-description {
  line-height: 1.3rem;
  max-height: 3rem;
  overflow: hidden;
}

@keyframes pulse {
  0%,
  100% {
    opacity: 1;
  }
  50% {
    opacity: 0.5;
  }
}
</style>
