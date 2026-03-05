<template>
  <q-page class="profile-page" padding>
    <div class="page-header q-mb-lg">
      <h1 class="text-h3 text-weight-bold text-grey-8">Meu Perfil</h1>
    </div>

    <q-card>
      <q-card-section>
        <div class="row q-col-gutter-md">
          <div class="col-12 text-center">
            <q-avatar size="120px">
              <img
                v-if="authStore.profile?.profilePicture"
                :src="authStore.profile.profilePicture"
              />
              <q-icon v-else name="account_circle" size="120px" />
            </q-avatar>
          </div>
          <div class="col-12">
            <q-item>
              <q-item-section>
                <q-item-label caption>Nome</q-item-label>
                <q-item-label>
                  {{ authStore.profile?.firstName }} {{ authStore.profile?.lastName }}
                </q-item-label>
              </q-item-section>
            </q-item>
            <q-item>
              <q-item-section>
                <q-item-label caption>Email</q-item-label>
                <q-item-label>{{ authStore.profile?.email }}</q-item-label>
              </q-item-section>
            </q-item>
            <q-item>
              <q-item-section>
                <q-item-label caption>Telefone</q-item-label>
                <q-item-label>{{ authStore.profile?.phone }}</q-item-label>
              </q-item-section>
            </q-item>
            <q-item>
              <q-item-section>
                <q-item-label caption>Função</q-item-label>
                <q-item-label>{{ authStore.profile?.role }}</q-item-label>
              </q-item-section>
            </q-item>
          </div>
        </div>
      </q-card-section>
    </q-card>
  </q-page>
</template>

<script setup lang="ts">
import { useAuthStore } from '../stores/auth';

const authStore = useAuthStore();
</script>
