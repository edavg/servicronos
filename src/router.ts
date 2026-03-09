import { watch } from "vue";
import { createRouter, createWebHistory } from "vue-router";
import { handleHotUpdate, routes } from "vue-router/auto-routes";
import { useAuthStore } from "./stores/auth";
import { USER_ROLES } from "./constants/roles";

const avoidedRoutes = ["/registration/", "/registration"];

export const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 };
  },
});

router.beforeEach(async (to) => {
  const authStore = useAuthStore();

  if (avoidedRoutes.includes(to.fullPath)) {
    return "/";
  }

  if (!authStore.isInitialized) {
    await new Promise<void>((resolve) => {
      const stop = watch(
        () => authStore.isInitialized,
        (val) => {
          if (val) {
            stop();
            resolve();
          }
        },
      );
    });
  }

  const requiresAuth = to.meta.requiresAuth;
  const requiresAdmin = to.meta.requiresAdmin;

  if (requiresAuth && !authStore.session) {
    return { path: "/login", query: { redirect: to.fullPath } };
  } else if (requiresAdmin) {
    if (authStore.profile?.role === USER_ROLES.ADMIN) {
      return;
    } else {
      return "/";
    }
  } else {
    return;
  }
});

if (import.meta.hot) {
  handleHotUpdate(router);
}
