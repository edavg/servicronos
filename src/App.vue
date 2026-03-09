<script setup lang="ts">
import { useAuthStore } from "@/stores/auth";
import { Toaster } from "vue-sonner";
import "vue-sonner/style.css";

const authStore = useAuthStore();
authStore.initializeAuth();
</script>

<template>
  <RouterView />
  <Toaster />
</template>
