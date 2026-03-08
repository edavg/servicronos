<script setup lang="ts">
import RegisterForm from "@/components/partials/auth/RegisterForm.vue";
import Header from "@/components/partials/layout/header.vue";
</script>

<template>
  <Header />
  <div class="container py-12 md:py-24">
    <RegisterForm />
  </div>
  <Footer />
</template>
