import { Router } from 'vue-router';
import { useAuthStore } from '../stores/auth';

export async function setupAuth(router: Router) {
  const authStore = useAuthStore();

  // Initialize auth state
  await authStore.initializeAuth();

  // Setup navigation guards
  router.beforeEach((to, from, next) => {
    const requiresAuth = to.matched.some((record) => record.meta.requiresAuth);
    const requiresAdmin = to.matched.some((record) => record.meta.requiresAdmin);

    if (requiresAuth && !authStore.isAuthenticated) {
      // Redirect to home and show sign in modal
      authStore.showSignIn = true;
      next('/');
    } else if (requiresAdmin && !authStore.isAdmin) {
      // Redirect to home if not admin
      next('/');
    } else {
      next();
    }
  });
}
