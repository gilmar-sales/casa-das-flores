<template>
  <q-page class="shopbag-page">
    <div class="page-header q-mb-lg">
      <h1 class="text-h3 text-weight-bold text-grey-8">Cesta de Compras</h1>
      <p class="text-grey-6">Revise seus itens antes de finalizar</p>
    </div>

    <div v-if="shopBagStore.items.length === 0" class="empty-bag">
      <q-icon name="shopping_bag" size="120px" color="grey-4" />
      <p class="text-h5 text-grey-6 q-mt-md">Sua cesta está vazia</p>
      <q-btn
        color="positive"
        label="Continuar Comprando"
        icon="shopping_cart"
        to="/"
        class="q-mt-md"
      />
    </div>

    <div v-else class="row q-col-gutter-lg">
      <!-- Items List -->
      <div class="col-12 col-md-8">
        <q-card>
          <q-list separator>
            <q-item
              v-for="item in shopBagStore.items"
              :key="item.id"
              class="bag-item"
            >
              <q-item-section avatar>
                <q-avatar size="80px" square>
                  <img
                    v-if="item.product.pictures?.length"
                    :src="item.product.pictures[0].path"
                  />
                  <q-icon v-else name="image" size="40px" color="grey-5" />
                </q-avatar>
              </q-item-section>

              <q-item-section>
                <q-item-label class="text-h6 text-weight-bold">
                  {{ item.product.name }}
                </q-item-label>
                <q-item-label caption>
                  {{ item.product.description }}
                </q-item-label>
                <q-item-label class="text-h6 text-positive q-mt-sm">
                  {{ formatPrice(item.product.unitPrice) }}
                </q-item-label>
              </q-item-section>

              <q-item-section side>
                <div class="column items-center q-gutter-sm">
                  <!-- Quantity Controls -->
                  <div class="row items-center q-gutter-sm">
                    <q-btn
                      round
                      dense
                      flat
                      icon="remove"
                      color="positive"
                      size="sm"
                      @click="shopBagStore.decreaseCount(item.product)"
                    />
                    <span class="text-h6 text-weight-bold">
                      {{ item.quantity }}
                    </span>
                    <q-btn
                      round
                      dense
                      flat
                      icon="add"
                      color="positive"
                      size="sm"
                      @click="shopBagStore.increaseCount(item.product)"
                    />
                  </div>

                  <!-- Remove Button -->
                  <q-btn
                    flat
                    dense
                    label="Remover"
                    icon="delete"
                    color="negative"
                    size="sm"
                    @click="shopBagStore.popItem(item.product)"
                  />

                  <!-- Subtotal -->
                  <div class="text-grey-7">
                    Subtotal: {{ formatPrice(item.product.unitPrice * item.quantity) }}
                  </div>
                </div>
              </q-item-section>
            </q-item>
          </q-list>
        </q-card>
      </div>

      <!-- Summary -->
      <div class="col-12 col-md-4">
        <q-card>
          <q-card-section>
            <div class="text-h6 text-weight-bold q-mb-md">Resumo do Pedido</div>

            <div class="summary-row">
              <span>Itens ({{ shopBagStore.totalItems() }})</span>
              <span>{{ formatPrice(shopBagStore.totalPrice()) }}</span>
            </div>

            <q-separator class="q-my-md" />

            <div class="summary-row text-h6 text-weight-bold">
              <span>Total</span>
              <span class="text-positive">
                {{ formatPrice(shopBagStore.totalPrice()) }}
              </span>
            </div>
          </q-card-section>

          <q-card-actions vertical>
            <q-btn
              color="positive"
              label="Finalizar Compra"
              icon="check_circle"
              unelevated
              @click="checkout"
            />
            <q-btn
              flat
              label="Continuar Comprando"
              color="grey-7"
              to="/"
            />
          </q-card-actions>
        </q-card>
      </div>
    </div>
  </q-page>
</template>

<script setup lang="ts">
import { useShopBagStore } from '../stores/shopBag';
import { useQuasar } from 'quasar';

const shopBagStore = useShopBagStore();
const $q = useQuasar();

const formatPrice = (price: number) => {
  return price.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  });
};

const checkout = () => {
  $q.notify({
    type: 'info',
    message: 'Funcionalidade de checkout em desenvolvimento',
    position: 'top-right'
  });
};
</script>

<style scoped lang="scss">
.shopbag-page {
  .page-header {
    text-align: center;
    padding: 32px 0;
  }

  .empty-bag {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 80px 20px;
  }

  .bag-item {
    padding: 16px;
  }

  .summary-row {
    display: flex;
    justify-content: space-between;
    margin-bottom: 8px;
  }
}
</style>
