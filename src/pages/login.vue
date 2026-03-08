<script setup lang="ts">
import LoginForm from "@/components/partials/auth/LoginForm.vue";
import Footer from "@/components/partials/layout/footer.vue";
import Header from "@/components/partials/layout/header.vue";
</script>

<template>
  <Header />
  <div class="container py-12 md:py-24">
    <LoginForm />
  </div>
  <Footer />
</template>
