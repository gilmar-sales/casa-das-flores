import { createRouter, createWebHistory, RouteRecordRaw } from 'vue-router';

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    component: () => import('../layouts/MainLayout.vue'),
    children: [
      {
        path: '',
        name: 'home',
        component: () => import('../pages/HomePage.vue')
      },
      {
        path: 'product/:slug',
        name: 'product-detail',
        component: () => import('../pages/ProductDetail.vue')
      },
      {
        path: 'shopbag',
        name: 'shopbag',
        component: () => import('../pages/ShopBag.vue')
      },
      {
        path: 'profile',
        name: 'profile',
        component: () => import('../pages/ProfilePage.vue'),
        meta: { requiresAuth: true }
      },
      {
        path: 'wishlist',
        name: 'wishlist',
        component: () => import('../pages/WishlistPage.vue')
      },
      {
        path: 'support',
        name: 'support',
        component: () => import('../pages/SupportPage.vue')
      },
      {
        path: 'search',
        name: 'search',
        component: () => import('../pages/SearchPage.vue')
      }
    ]
  },
  {
    path: '/admin',
    component: () => import('../layouts/AdminLayout.vue'),
    meta: { requiresAuth: true, requiresAdmin: true },
    children: [
      {
        path: '',
        name: 'admin-overview',
        component: () => import('../pages/admin/OverviewPage.vue')
      },
      {
        path: 'products',
        name: 'admin-products',
        component: () => import('../pages/admin/ProductsPage.vue')
      },
      {
        path: 'customers',
        name: 'admin-customers',
        component: () => import('../pages/admin/CustomersPage.vue')
      },
      {
        path: 'orders',
        name: 'admin-orders',
        component: () => import('../pages/admin/OrdersPage.vue')
      },
      {
        path: 'sales',
        name: 'admin-sales',
        component: () => import('../pages/admin/SalesPage.vue')
      },
      {
        path: 'announcements',
        name: 'admin-announcements',
        component: () => import('../pages/admin/AnnouncementsPage.vue')
      }
    ]
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: () => import('../pages/NotFoundPage.vue')
  }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

export default router;
