<template>
  <q-layout view="hHh LpR fFf">
    <!-- Header -->
    <q-header elevated class="bg-positive text-white">
      <q-toolbar>
        <q-btn
          flat
          dense
          round
          icon="menu"
          @click="drawerOpen = !drawerOpen"
        />
        <q-toolbar-title>
          <div class="row items-center">
            <q-icon name="store" size="32px" class="q-mr-sm" />
            <span>Casa das Flores - Admin</span>
          </div>
        </q-toolbar-title>
        <q-btn flat round dense icon="home" to="/" />
        <q-btn
          flat
          round
          dense
          icon="logout"
          @click="authStore.logout"
        />
      </q-toolbar>
    </q-header>

    <!-- Drawer / Sidebar -->
    <q-drawer
      v-model="drawerOpen"
      show-if-above
      bordered
      :width="250"
      :breakpoint="1024"
    >
      <q-scroll-area class="fit">
        <q-list>
          <q-item-label header class="text-weight-bold">
            Dashboard
          </q-item-label>

          <q-item
            clickable
            v-ripple
            :active="$route.name === 'admin-overview'"
            active-class="bg-positive text-white"
            to="/admin"
          >
            <q-item-section avatar>
              <q-icon name="dashboard" />
            </q-item-section>
            <q-item-section>Visão Geral</q-item-section>
          </q-item>

          <q-item
            clickable
            v-ripple
            :active="$route.name === 'admin-products'"
            active-class="bg-positive text-white"
            to="/admin/products"
          >
            <q-item-section avatar>
              <q-icon name="inventory_2" />
            </q-item-section>
            <q-item-section>Produtos</q-item-section>
          </q-item>

          <q-item
            clickable
            v-ripple
            :active="$route.name === 'admin-customers'"
            active-class="bg-positive text-white"
            to="/admin/customers"
          >
            <q-item-section avatar>
              <q-icon name="people" />
            </q-item-section>
            <q-item-section>Clientes</q-item-section>
          </q-item>

          <q-item
            clickable
            v-ripple
            :active="$route.name === 'admin-orders'"
            active-class="bg-positive text-white"
            to="/admin/orders"
          >
            <q-item-section avatar>
              <q-icon name="shopping_cart" />
            </q-item-section>
            <q-item-section>Pedidos</q-item-section>
          </q-item>

          <q-item
            clickable
            v-ripple
            :active="$route.name === 'admin-sales'"
            active-class="bg-positive text-white"
            to="/admin/sales"
          >
            <q-item-section avatar>
              <q-icon name="analytics" />
            </q-item-section>
            <q-item-section>Vendas</q-item-section>
          </q-item>

          <q-item
            clickable
            v-ripple
            :active="$route.name === 'admin-announcements'"
            active-class="bg-positive text-white"
            to="/admin/announcements"
          >
            <q-item-section avatar>
              <q-icon name="campaign" />
            </q-item-section>
            <q-item-section>Anúncios</q-item-section>
          </q-item>

          <q-separator class="q-my-md" />

          <q-item-label header class="text-weight-bold">
            Configurações
          </q-item-label>

          <q-item clickable v-ripple to="/profile">
            <q-item-section avatar>
              <q-icon name="person" />
            </q-item-section>
            <q-item-section>Perfil</q-item-section>
          </q-item>

          <q-item clickable v-ripple @click="authStore.logout">
            <q-item-section avatar>
              <q-icon name="logout" />
            </q-item-section>
            <q-item-section>Sair</q-item-section>
          </q-item>
        </q-list>
      </q-scroll-area>
    </q-drawer>

    <!-- Page Content -->
    <q-page-container>
      <q-page padding>
        <router-view />
      </q-page>
    </q-page-container>
  </q-layout>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useAuthStore } from '../stores/auth';

const authStore = useAuthStore();
const drawerOpen = ref(true);
</script>

<style scoped lang="scss">
.q-item {
  transition: all 0.3s;

  &:hover {
    background-color: rgba(0, 0, 0, 0.05);
  }
}
</style>
