<script setup lang="ts">
import Hero from "@/components/partials/homepage/hero.vue";
import Info from "@/components/partials/homepage/info.vue";
import NextEvents from "@/components/partials/homepage/nextEvents.vue";
import UrgentEvents from "@/components/partials/homepage/urgentEvents.vue";
import RecentRankings from "@/components/partials/homepage/recentRankings.vue";
import Footer from "@/components/partials/layout/footer.vue";
import Header from "@/components/partials/layout/header.vue";
</script>

<template>
  <Header />
  <Hero />
  <UrgentEvents />
  <NextEvents />
  <Info />
  <RecentRankings />
  <Footer />
</template>
