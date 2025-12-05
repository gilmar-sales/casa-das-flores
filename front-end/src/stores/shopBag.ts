import { defineStore } from 'pinia';
import { ref, watch } from 'vue';
import { LocalStorage } from 'quasar';
import type { Product, BagItem } from '../types';
import { api } from '../boot/axios';
import { useAuthStore } from './auth';

const GUEST_BAG_KEY = '@guessBag';
const USER_BAG_KEY = '@userBag';

export const useShopBagStore = defineStore('shopBag', () => {
  // State
  const items = ref<BagItem[]>([]);
  const authStore = useAuthStore();

  // Initialize bag from localStorage or API
  const initializeBag = async () => {
    if (authStore.isAuthenticated) {
      try {
        const response = await api.get('/customer/shopbag');
        items.value = response.data;
      } catch (error) {
        console.error('Failed to load bag from server:', error);
        loadFromLocalStorage();
      }
    } else {
      loadFromLocalStorage();
    }
  };

  // Load from localStorage
  const loadFromLocalStorage = () => {
    const key = authStore.isAuthenticated ? USER_BAG_KEY : GUEST_BAG_KEY;
    const storedItems = LocalStorage.getItem(key);
    if (storedItems) {
      items.value = storedItems as BagItem[];
    }
  };

  // Save to localStorage
  const saveToLocalStorage = () => {
    const key = authStore.isAuthenticated ? USER_BAG_KEY : GUEST_BAG_KEY;
    LocalStorage.set(key, items.value);
  };

  // Watch for changes and persist to localStorage
  watch(items, saveToLocalStorage, { deep: true });

  // Check if product is in bag
  const contains = (product: Product): boolean => {
    return items.value.some((item) => item.product.id === product.id);
  };

  // Get item from bag
  const getItem = (product: Product): BagItem | undefined => {
    return items.value.find((item) => item.product.id === product.id);
  };

  // Add item to bag
  const pushItem = async (product: Product) => {
    if (contains(product)) {
      return;
    }

    const newItem: BagItem = {
      id: 0, // Will be set by server if authenticated
      product,
      quantity: 1
    };

    if (authStore.isAuthenticated) {
      try {
        const response = await api.post('/customer/shopbag', {
          product_id: product.id
        });
        newItem.id = response.data.id;
        items.value.push(newItem);
      } catch (error) {
        console.error('Failed to add item to bag:', error);
      }
    } else {
      items.value.push(newItem);
    }
  };

  // Remove item from bag
  const popItem = async (product: Product) => {
    const index = items.value.findIndex((item) => item.product.id === product.id);
    if (index === -1) return;

    if (authStore.isAuthenticated) {
      try {
        await api.delete(`/customer/shopbag/${product.id}`);
        items.value.splice(index, 1);
      } catch (error) {
        console.error('Failed to remove item from bag:', error);
      }
    } else {
      items.value.splice(index, 1);
    }
  };

  // Increase quantity
  const increaseCount = async (product: Product) => {
    const item = getItem(product);
    if (!item) return;

    if (authStore.isAuthenticated) {
      try {
        await api.put('/customer/shopbag', {
          product_id: product.id,
          count: item.quantity + 1
        });
        item.quantity += 1;
      } catch (error) {
        console.error('Failed to increase quantity:', error);
      }
    } else {
      item.quantity += 1;
    }
  };

  // Decrease quantity
  const decreaseCount = async (product: Product) => {
    const item = getItem(product);
    if (!item) return;

    if (item.quantity <= 1) {
      await popItem(product);
      return;
    }

    if (authStore.isAuthenticated) {
      try {
        await api.put('/customer/shopbag', {
          product_id: product.id,
          count: item.quantity - 1
        });
        item.quantity -= 1;
      } catch (error) {
        console.error('Failed to decrease quantity:', error);
      }
    } else {
      item.quantity -= 1;
    }
  };

  // Get total items count
  const totalItems = () => {
    return items.value.reduce((sum, item) => sum + item.quantity, 0);
  };

  // Get total price
  const totalPrice = () => {
    return items.value.reduce(
      (sum, item) => sum + item.product.unitPrice * item.quantity,
      0
    );
  };

  // Clear bag
  const clearBag = () => {
    items.value = [];
  };

  return {
    // State
    items,

    // Actions
    initializeBag,
    contains,
    getItem,
    pushItem,
    popItem,
    increaseCount,
    decreaseCount,
    totalItems,
    totalPrice,
    clearBag
  };
});
