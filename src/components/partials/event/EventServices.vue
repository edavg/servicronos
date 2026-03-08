<script setup lang="ts">
import Chip from "@/assets/chip.svg";
import Agua from "@/assets/agua.svg";
import Medalla from "@/assets/medalla.svg";
import Seguro from "@/assets/medico.svg";
</script>

<template>
  <div class="container space-y-6">
    <div class="flex items-center gap-2">
      <div class="w-7 h-1 bg-primary"></div>
      <h3 class="text-lg lg:text-xl uppercase">Kit & Servicios Incluidos</h3>
    </div>
    <div class="grid xl:grid-cols-2 gap-6 xl:gap-y-10">
      <div class="bg-white shadow p-6 rounded-lg flex gap-4">
        <div
          class="flex items-center justify-center bg-primary/5 rounded-full shrink-0 size-12"
        >
          <img :src="Chip" alt="" />
        </div>
        <div>
          <h4 class="font-bold text-lg lg:text-xl">Chip de Cronometraje</h4>
          <p class="text-card-foreground text-sm">
            Sistema de última generación para medición precisa de tu tiempo
            oficial.
          </p>
        </div>
      </div>
      <div class="bg-white shadow p-6 rounded-lg flex gap-4">
        <div
          class="flex items-center justify-center bg-primary/5 rounded-full shrink-0 size-12"
        >
          <img :src="Agua" alt="" />
        </div>
        <div>
          <h4 class="font-bold text-lg lg:text-xl">Puestos de Hidratación</h4>
          <p class="text-card-foreground text-sm">
            Ubicados estratégicamente cada 5km con agua, isotónicas y frutas.
          </p>
        </div>
      </div>
      <div class="bg-white shadow p-6 rounded-lg flex gap-4">
        <div
          class="flex items-center justify-center bg-primary/5 rounded-full shrink-0 size-12"
        >
          <img :src="Medalla" alt="" />
        </div>
        <div>
          <h4 class="font-bold text-lg lg:text-xl">Medalla Finisher</h4>
          <p class="text-card-foreground text-sm">
            Diseño exclusivo coleccionable al cruzar la línea de meta.
          </p>
        </div>
      </div>
      <div class="bg-white shadow p-6 rounded-lg flex gap-4">
        <div
          class="flex items-center justify-center bg-primary/5 rounded-full shrink-0 size-12"
        >
          <img :src="Seguro" alt="" />
        </div>
        <div>
          <h4 class="font-bold text-lg lg:text-xl">Seguro Médico</h4>
          <p class="text-card-foreground text-sm">
            Cobertura total de accidentes durante el desarrollo del evento.
          </p>
        </div>
      </div>
    </div>
  </div>
</template>
