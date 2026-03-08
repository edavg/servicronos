<script setup lang="ts">
import Hero from "@/components/partials/homepage/hero.vue";
import Info from "@/components/partials/homepage/info.vue";
import NextEvents from "@/components/partials/homepage/nextEvents.vue";
import Footer from "@/components/partials/layout/footer.vue";
import Header from "@/components/partials/layout/header.vue";
import { Button } from "@/components/ui/button";
import { useUrgentEvents, useTopRankings } from "@/loaders";
import { Trophy } from "lucide-vue-next";

const { data: urgentEvents } = useUrgentEvents();
const { data: topRankings } = useTopRankings();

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
  <Header />
  <Hero />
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
  <NextEvents />
  <Info />
  <section>
    <div class="container py-6">
      <div class="bg-white rounded-lg p-6 lg:p-8 shadow-sm border space-y-8">
        <div class="flex gap-6 justify-between items-center pb-4">
          <div class="space-y-1">
            <h3
              class="text-xl lg:text-2xl font-bold uppercase tracking-tighter"
            >
              Rankings Recientes
            </h3>
          </div>
          <div class="flex items-center justify-center">
            <Trophy class="text-accent size-6" />
          </div>
        </div>

        <div class="space-y-4">
          <div
            v-for="rank in topRankings"
            :key="rank.id"
            class="flex items-center justify-between group p-3 rounded-xl hover:bg-slate-50 transition-all duration-300"
          >
            <div class="flex items-center gap-4">
              <!-- Círculo de 40px (size-10) -->
              <div
                class="size-10 rounded-full bg-slate-900 flex items-center justify-center font-black text-white shrink-0 text-sm shadow-lg"
              >
                {{ rank.full_name?.charAt(0).toUpperCase() }}
              </div>
              <div class="flex flex-col min-w-0">
                <span
                  class="font-bold text-sm lg:text-base leading-snug truncate max-w-[150px] sm:max-w-xs"
                >
                  {{ rank.full_name }}
                </span>
                <span
                  class="text-muted-foreground text-[10px] lg:text-xs font-semibold uppercase tracking-wider flex items-center gap-1"
                >
                  <span
                    class="inline-block size-1 bg-slate-300 rounded-full"
                  ></span>
                  {{ rank.event?.name }}
                </span>
              </div>
            </div>
            <div class="flex items-center gap-3">
              <div
                class="font-bold text-primary text-sm lg:text-xl tabular-nums tracking-tighter"
              >
                {{ rank.finish_time }}
              </div>
            </div>
          </div>
        </div>
        <div class="flex justify-center">
          <RouterLink to="/resultados">
            <Button variant="link"> Ver ranking oficial global </Button>
          </RouterLink>
        </div>
      </div>
    </div>
  </section>
  <Footer />
</template>
