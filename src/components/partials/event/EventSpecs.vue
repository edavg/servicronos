<script setup lang="ts">
import type { Event } from "@/types/extract";
import Ficha from "@/assets/ficha.svg";
import Terreno from "@/assets/terreno.svg";
import Dificultad from "@/assets/dificultad.svg";

defineProps<{
  event: Event;
  formattedStartTime: string;
}>();
</script>

<template>
  <div
    class="bg-white shadow rounded-lg p-6 lg:p-6 w-full sm:max-w-md h-fit mx-auto"
  >
    <div class="flex justify-between gap-6 items-center border-b pb-4">
      <div class="flex gap-2 items-center">
        <div class="bg-primary text-white p-2 rounded-lg border-0.5">
          <img :src="Ficha" alt="" />
        </div>
        <h3 class="text-lg sm:text-xl lg:text-2xl">Ficha Técnica</h3>
      </div>
      <div>
        <div
          class="text-primary font-bold bg-primary/5 text-sm px-2 py-1 rounded-full select-none pointer-events-none"
        >
          {{ event.distance_km }}k series
        </div>
      </div>
    </div>
    <div class="flex sm:divide-x py-6 justify-between">
      <div class="px-2 sm:px-8 flex flex-col items-center">
        <img :src="Terreno" alt="" class="mx-auto" />
        <span class="text-card-foreground font-bold tracking-wide text-xs"
          >DESNIVEL</span
        >
        <span class="uppercase font-black">{{ event.ramp }}</span>
      </div>
      <div class="px-2 sm:px-8 flex flex-col items-center">
        <img :src="Dificultad" alt="" class="mx-auto" />
        <span class="text-card-foreground tracking-wide font-bold text-xs"
          >DIFICULTAD</span
        >
        <span class="uppercase font-black">{{ event.difficulty }}</span>
      </div>
      <div class="px-2 sm:px-8 flex flex-col items-center">
        <img :src="Terreno" alt="" class="mx-auto" />
        <span class="text-card-foreground tracking-wide font-bold text-xs"
          >TERRENO</span
        >
        <span class="uppercase font-black">{{ event.terrain_type }}</span>
      </div>
    </div>
    <div class="flex justify-between gap-6 py-6">
      <div class="flex flex-col">
        <span class="text-card-foreground font-bold tracking-wide text-xs"
          >DISTANCIA PRINCIPAL</span
        >
        <span class="text-primary font-black text-3xl"
          >{{ event.distance_km }}K</span
        >
      </div>
      <div class="flex flex-col">
        <span
          class="text-card-foreground text-right font-bold tracking-wide text-xs"
          >LARGADA</span
        >
        <span class="font-bold text-xl">{{ formattedStartTime }}</span>
      </div>
    </div>
  </div>
</template>
