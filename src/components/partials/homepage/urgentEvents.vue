<script setup lang="ts">
import { useUrgentEvents } from "@/loaders";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

const { data: urgentEvents, isLoading } = useUrgentEvents();

function formatRemaining(event: any) {
  const diff =
    new Date(event.registration_closes).getTime() - new Date().getTime();
  const days = Math.ceil(diff / (1000 * 60 * 60 * 24));

  if (event.remaining_slots <= 10 && event.remaining_slots > 0) {
    return `Quedan ${event.remaining_slots} cupos`;
  }

  if (days <= 0) return "Cierra hoy";
  if (days === 1) return "Cierra en 24h";
  return `Cierra en ${days} días`;
}
</script>

<template>
  <div v-if="isLoading">
    <div class="container py-8">
      <div class="bg-dark shadow rounded-lg p-4 lg:p-6 text-white space-y-4">
        <div class="pt-32">
          <Skeleton class="h-16 max-w-sm rounded-lg bg-white/10" />
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Skeleton class="h-18 w-full rounded-lg bg-white/10" />
          <Skeleton class="h-18 w-full rounded-lg bg-white/10" />
        </div>
      </div>
    </div>
  </div>
  <section v-if="urgentEvents && urgentEvents.length > 0">
    <div class="container py-8">
      <div class="bg-dark shadow rounded-lg p-4 lg:p-6 text-white space-y-4">
        <div class="pt-32">
          <h2 class="text-lg sm:text-xl lg:text-2xl font-bold">
            Cierre Inminente
          </h2>
          <p class="text-white/60 text-sm">
            Asegura tu lugar antes de que termine el plazo
          </p>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div
            v-for="event in urgentEvents"
            :key="event.id"
            class="flex gap-6 justify-between items-center w-full bg-white/10 border rounded-lg border-white/20 p-4"
          >
            <div>
              <p
                class="font-bold text-accent lg:text-lg leading-tight tracking-tighter"
              >
                {{ event.name }}
              </p>
              <p class="text-white/80 text-sm">
                {{ formatRemaining(event) }}
              </p>
            </div>
            <RouterLink :to="`/registration/${event.slug}`">
              <Button> GO </Button>
            </RouterLink>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
