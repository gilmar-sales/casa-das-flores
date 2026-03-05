<template>
  <q-page class="product-detail-page">
    <div v-if="loading" class="row q-col-gutter-lg">
      <div class="col-12 col-md-6">
        <q-skeleton height="400px" />
      </div>
      <div class="col-12 col-md-6">
        <q-skeleton type="text" width="60%" height="40px" />
        <q-skeleton type="text" class="q-mt-md" />
        <q-skeleton type="text" width="80%" />
        <q-skeleton type="text" width="40%" height="50px" class="q-mt-lg" />
      </div>
    </div>

    <div v-else-if="product" class="row q-col-gutter-lg">
      <!-- Product Images -->
      <div class="col-12 col-md-6">
        <q-card flat bordered>
          <q-img
            v-if="product.pictures?.length"
            :src="product.pictures[0].path"
            :ratio="1"
            spinner-color="positive"
          />
          <div v-else class="no-image">
            <q-icon name="image" size="120px" color="grey-4" />
          </div>
        </q-card>
      </div>

      <!-- Product Info -->
      <div class="col-12 col-md-6">
        <h1 class="text-h3 text-weight-bold text-grey-8 q-mb-md">
          {{ product.name }}
        </h1>

        <div class="text-h4 text-positive text-weight-bold q-mb-lg">
          {{ formatPrice(product.unitPrice) }}
        </div>

        <q-separator class="q-mb-md" />

        <div class="text-body1 text-grey-7 q-mb-lg">
          {{ product.description }}
        </div>

        <div class="q-mb-lg">
          <div class="text-subtitle2 text-grey-7">Categoria</div>
          <q-chip color="positive" text-color="white">
            {{ product.category }}
          </q-chip>
        </div>

        <div class="q-mb-lg">
          <div class="text-subtitle2 text-grey-7 q-mb-sm">Dimensões</div>
          <div class="row q-gutter-md">
            <div>
              <strong>Largura:</strong> {{ product.width }}cm
            </div>
            <div>
              <strong>Altura:</strong> {{ product.height }}cm
            </div>
            <div>
              <strong>Comprimento:</strong> {{ product.lenght }}cm
            </div>
          </div>
        </div>

        <q-separator class="q-mb-md" />

        <!-- Actions -->
        <div class="row q-gutter-md">
          <q-btn
            v-if="isInBag"
            color="negative"
            label="Remover da Cesta"
            icon="remove_shopping_cart"
            :loading="bagLoading"
            @click="removeFromBag"
          />
          <q-btn
            v-else
            color="positive"
            label="Adicionar à Cesta"
            icon="add_shopping_cart"
            :loading="bagLoading"
            @click="addToBag"
          />
          <q-btn
            flat
            color="grey-7"
            label="Voltar"
            icon="arrow_back"
            @click="$router.back()"
          />
        </div>
      </div>
    </div>

    <div v-else class="text-center q-pa-xl">
      <q-icon name="error" size="100px" color="grey-5" />
      <p class="text-h6 text-grey-6 q-mt-md">
        Produto não encontrado
      </p>
      <q-btn
        color="positive"
        label="Voltar"
        to="/"
        class="q-mt-md"
      />
    </div>
  </q-page>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import { api } from '../boot/axios';
import { useShopBagStore } from '../stores/shopBag';
import type { Product } from '../types';

const route = useRoute();
const shopBagStore = useShopBagStore();

const product = ref<Product | null>(null);
const loading = ref(false);
const bagLoading = ref(false);

const isInBag = computed(() => {
  return product.value ? shopBagStore.contains(product.value) : false;
});

const formatPrice = (price: number) => {
  return price.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  });
};

const fetchProduct = async () => {
  loading.value = true;
  try {
    const slug = route.params.slug;
    const response = await api.get(`/product/${slug}`);
    product.value = response.data;
  } catch (error) {
    console.error('Failed to fetch product:', error);
  } finally {
    loading.value = false;
  }
};

const addToBag = async () => {
  if (!product.value) return;
  bagLoading.value = true;
  await shopBagStore.pushItem(product.value);
  bagLoading.value = false;
};

const removeFromBag = async () => {
  if (!product.value) return;
  bagLoading.value = true;
  await shopBagStore.popItem(product.value);
  bagLoading.value = false;
};

onMounted(() => {
  fetchProduct();
});
</script>

<style scoped lang="scss">
.product-detail-page {
  padding: 32px 0;

  .no-image {
    height: 400px;
    display: flex;
    align-items: center;
    justify-content: center;
    background-color: $grey-2;
  }
}
</style>
