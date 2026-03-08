<script setup lang="ts">
import Cronograma from "@/assets/cronograma.svg";
import Reglamento from "@/assets/reglamento.svg";
</script>

<template>
  <div class="container py-6 lg:py-12 grid lg:grid-cols-2 gap-6">
    <div class="space-y-6">
      <div class="flex items-center gap-2">
        <img :src="Cronograma" alt="" />
        <h3 class="text-lg sm:text-xl lg:text-2xl">Cronograma Oficial</h3>
      </div>
      <div class="w-full p-4 bg-white rounded-lg shadow h-32"></div>
    </div>
    <div class="space-y-6">
      <div class="flex items-center gap-2">
        <img :src="Reglamento" alt="" />
        <h3 class="text-lg sm:text-xl lg:text-2xl">Reglamento & Equipo</h3>
      </div>
      <div class="w-full p-4 bg-white rounded-lg shadow h-32"></div>
    </div>
  </div>
</template>
