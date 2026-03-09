<script setup lang="ts">
import Run from "@/assets/run.svg";
import { Calendar as CalendarIcon, MapPinned, MapPin } from "lucide-vue-next";
import Badge from "@/components/ui/badge/Badge.vue";

defineProps<{
  event: any;
  formattedDate: string;
}>();
</script>

<template>
  <section v-if="event">
    <div class="container py-6">
      <div
        class="bg-white shadow rounded-lg p-6 w-full flex flex-col sm:flex-row justify-between sm:items-center gap-6"
      >
        <div class="flex gap-4">
          <div
            class="bg-primary size-14 grid place-items-center rounded-lg shadow-inner"
          >
            <img :src="Run" alt="Run" />
          </div>
          <div class="space-y-2">
            <h1 class="font-bold text-lg sm:text-xl lg:text-2xl">
              {{ event.name }}
            </h1>
            <div
              class="flex gap-2 text-[10px] items-center text-muted-foreground"
            >
              <div class="flex gap-1 items-center">
                <CalendarIcon class="size-4" />
                <span> {{ formattedDate }}</span>
              </div>
              <div class="flex gap-1 items-center text-golden">
                <MapPinned class="size-4" />
                <span> {{ event.distance_km }}K </span>
              </div>
              <div class="flex gap-1 items-center">
                <MapPin class="size-4" />
                <span>
                  {{ event.location }}
                </span>
              </div>
            </div>
          </div>
        </div>
        <div>
          <Badge variant="success"> Inscripciones Abiertas</Badge>
        </div>
      </div>
    </div>
  </section>
</template>
