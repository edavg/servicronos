<script setup lang="ts">
import { useTopRankings } from "@/loaders";
import { Trophy } from "lucide-vue-next";
import { Button } from "@/components/ui/button";

const { data: topRankings } = useTopRankings();
</script>

<template>
  <section>
    <div class="container py-6">
      <div class="bg-white rounded-lg p-6 lg:p-8 shadow-sm border space-y-8">
        <div class="flex gap-6 justify-between items-center pb-4">
          <div class="space-y-1">
            <h3 class="text-xl lg:text-2xl font-bold tracking-tighter">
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
            <Button variant="link" class="font-bold">
              Ver ranking oficial global
            </Button>
          </RouterLink>
        </div>
      </div>
    </div>
  </section>
</template>
