<template>
  <q-page class="home-page">
    <div class="page-header q-mb-lg">
      <h1 class="text-h3 text-weight-bold text-grey-8">Catálogo de Produtos</h1>
      <p class="text-grey-6">Explore nossa coleção de flores e plantas</p>
    </div>

    <!-- Filters -->
    <div class="filters-section q-mb-lg">
      <q-select
        v-model="selectedCategory"
        :options="categories"
        label="Categoria"
        outlined
        dense
        clearable
        style="max-width: 300px"
        @update:model-value="fetchProducts"
      />
    </div>

    <!-- Products Grid -->
    <div v-if="loading" class="row q-col-gutter-md">
      <div
        v-for="i in 8"
        :key="i"
        class="col-12 col-sm-6 col-md-4 col-lg-3"
      >
        <product-card :loading="true" />
      </div>
    </div>

    <div v-else-if="products.length === 0" class="text-center q-pa-xl">
      <q-icon name="inventory_2" size="100px" color="grey-5" />
      <p class="text-h6 text-grey-6 q-mt-md">
        Nenhum produto encontrado
      </p>
    </div>

    <div v-else class="row q-col-gutter-md">
      <div
        v-for="product in products"
        :key="product.id"
        class="col-12 col-sm-6 col-md-4 col-lg-3"
      >
        <product-card :product="product" />
      </div>
    </div>

    <!-- Pagination -->
    <div v-if="totalPages > 1" class="q-mt-lg flex flex-center">
      <q-pagination
        v-model="currentPage"
        :max="totalPages"
        :max-pages="7"
        direction-links
        boundary-links
        color="positive"
        @update:model-value="fetchProducts"
      />
    </div>
  </q-page>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { api } from '../boot/axios';
import type { Product } from '../types';
import ProductCard from '../components/molecules/ProductCard.vue';
import { useShopBagStore } from '../stores/shopBag';

const shopBagStore = useShopBagStore();

const products = ref<Product[]>([]);
const loading = ref(false);
const currentPage = ref(1);
const totalPages = ref(1);
const selectedCategory = ref<string | null>(null);
const categories = ref<string[]>([]);

const fetchProducts = async () => {
  loading.value = true;
  try {
    const response = await api.get(`/products/${currentPage.value}`);
    products.value = response.data;
    // TODO: Get total pages from API response
    totalPages.value = 5; // Placeholder
  } catch (error) {
    console.error('Failed to fetch products:', error);
  } finally {
    loading.value = false;
  }
};

const fetchCategories = async () => {
  try {
    const response = await api.get('/categories');
    categories.value = response.data.map((cat: any) => cat.name);
  } catch (error) {
    console.error('Failed to fetch categories:', error);
  }
};

onMounted(async () => {
  await Promise.all([
    fetchProducts(),
    fetchCategories(),
    shopBagStore.initializeBag()
  ]);
});
</script>

<style scoped lang="scss">
.home-page {
  .page-header {
    text-align: center;
    padding: 32px 0;
  }

  .filters-section {
    display: flex;
    justify-content: flex-start;
    gap: 16px;
  }
}
</style>
