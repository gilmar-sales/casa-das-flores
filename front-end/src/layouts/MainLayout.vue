<template>
  <q-layout view="hHh lpR fFf">
    <!-- Header / NavBar -->
    <q-header elevated class="bg-white text-positive">
      <q-toolbar class="main-toolbar">
        <div class="toolbar-content">
          <!-- Brand Section -->
          <div class="brand-section">
            <router-link to="/" class="brand-link">
              <q-icon name="store" size="40px" />
              <span class="brand-text gt-sm">Casa das Flores</span>
            </router-link>
          </div>

          <!-- Search Section (Desktop) -->
          <div class="search-section gt-xs">
            <q-input
              v-model="searchText"
              dense
              standout
              placeholder="Procurando alguma coisa?"
              class="search-input"
            >
              <template #append>
                <q-btn
                  flat
                  dense
                  icon="search"
                  color="positive"
                  @click="handleSearch"
                />
              </template>
            </q-input>
          </div>

          <!-- Actions Section -->
          <div class="actions-section">
            <q-btn
              flat
              round
              dense
              icon="chat"
              color="positive"
              to="/support"
            >
              <q-tooltip>Suporte</q-tooltip>
            </q-btn>

            <q-btn
              flat
              round
              dense
              icon="favorite_border"
              color="positive"
              to="/wishlist"
            >
              <q-tooltip>Desejos</q-tooltip>
            </q-btn>

            <q-btn
              flat
              round
              dense
              icon="shopping_bag"
              color="positive"
              to="/shopbag"
            >
              <q-badge
                v-if="bagItemsCount > 0"
                floating
                color="red"
                :label="bagItemsCount"
              />
              <q-tooltip>Cesta</q-tooltip>
            </q-btn>

            <!-- Account Menu -->
            <q-btn
              v-if="!authStore.isAuthenticated"
              flat
              round
              dense
              icon="account_circle"
              color="positive"
              @click="authStore.toggleSignIn"
            >
              <q-tooltip>Entrar</q-tooltip>
            </q-btn>
            <q-btn
              v-else
              flat
              round
              dense
              color="positive"
            >
              <q-avatar size="32px">
                <img
                  v-if="authStore.profile?.profilePicture"
                  :src="authStore.profile.profilePicture"
                />
                <q-icon v-else name="account_circle" size="32px" />
              </q-avatar>
              <q-menu>
                <q-list style="min-width: 200px">
                  <q-item>
                    <q-item-section>
                      <q-item-label class="text-weight-bold">
                        {{ authStore.profile?.firstName }}
                        {{ authStore.profile?.lastName }}
                      </q-item-label>
                      <q-item-label caption>
                        {{ authStore.profile?.email }}
                      </q-item-label>
                    </q-item-section>
                  </q-item>
                  <q-separator />
                  <q-item clickable v-close-popup to="/profile">
                    <q-item-section avatar>
                      <q-icon name="person" />
                    </q-item-section>
                    <q-item-section>Perfil</q-item-section>
                  </q-item>
                  <q-item
                    v-if="authStore.isAdmin"
                    clickable
                    v-close-popup
                    to="/admin"
                  >
                    <q-item-section avatar>
                      <q-icon name="admin_panel_settings" />
                    </q-item-section>
                    <q-item-section>Admin</q-item-section>
                  </q-item>
                  <q-separator />
                  <q-item clickable v-close-popup @click="authStore.logout">
                    <q-item-section avatar>
                      <q-icon name="logout" />
                    </q-item-section>
                    <q-item-section>Sair</q-item-section>
                  </q-item>
                </q-list>
              </q-menu>
            </q-btn>
          </div>
        </div>
      </q-toolbar>

      <!-- Mobile Search -->
      <q-toolbar class="lt-sm mobile-search">
        <q-input
          v-model="searchText"
          dense
          standout
          placeholder="Procurando alguma coisa?"
          class="full-width"
        >
          <template #append>
            <q-btn
              flat
              dense
              icon="search"
              color="positive"
              @click="handleSearch"
            />
          </template>
        </q-input>
      </q-toolbar>
    </q-header>

    <!-- Page Content -->
    <q-page-container>
      <div class="page-wrapper">
        <router-view />
      </div>
    </q-page-container>

    <!-- Sign In Modal -->
    <app-modal
      v-model="authStore.showSignIn"
      title="Entrar"
      width="450px"
    >
      <sign-in-form />
    </app-modal>

    <!-- Sign Up Modal -->
    <app-modal
      v-model="authStore.showSignUp"
      title="Inscrever-se"
      width="650px"
    >
      <sign-up-form />
    </app-modal>
  </q-layout>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '../stores/auth';
import { useShopBagStore } from '../stores/shopBag';
import AppModal from '../components/molecules/AppModal.vue';
import SignInForm from '../components/molecules/SignInForm.vue';
import SignUpForm from '../components/molecules/SignUpForm.vue';

const router = useRouter();
const authStore = useAuthStore();
const shopBagStore = useShopBagStore();

const searchText = ref('');

const bagItemsCount = computed(() => shopBagStore.totalItems());

const handleSearch = () => {
  if (searchText.value.trim()) {
    router.push(`/search?q=${encodeURIComponent(searchText.value)}`);
  }
};
</script>

<style scoped lang="scss">
.main-toolbar {
  padding: 8px 0;
}

.toolbar-content {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  max-width: 1330px;
  margin: 0 auto;
  padding: 0 16px;
}

.brand-section {
  .brand-link {
    display: flex;
    align-items: center;
    text-decoration: none;
    color: $positive;

    .brand-text {
      margin-left: 8px;
      font-size: 1.1rem;
      font-weight: 500;
    }
  }
}

.search-section {
  flex: 1;
  max-width: 600px;
  margin: 0 24px;

  .search-input {
    width: 100%;
  }
}

.actions-section {
  display: flex;
  gap: 4px;
  align-items: center;
}

.mobile-search {
  padding: 8px 16px;
  border-top: 1px solid $grey-3;
}

.page-wrapper {
  max-width: 1330px;
  margin: 0 auto;
  padding: 16px;
}
</style>
