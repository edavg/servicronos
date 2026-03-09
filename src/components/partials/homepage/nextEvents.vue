<script setup lang="ts">
import { Button } from "@/components/ui/button";
import { useNextEventsData } from "@/loaders";
import { ChevronRight } from "lucide-vue-next";
import CardEvent from "./CardEvent.vue";
import { Skeleton } from "@/components/ui/skeleton";

const { data, isPending } = useNextEventsData();
</script>

<template>
  <section>
    <div class="container py-6">
      <div class="flex items-center justify-between gap-6">
        <h2 class="text-2xl lg:text-3xl uppercase">Próximos Eventos</h2>
        <RouterLink to="/eventos">
          <Button variant="link">
            Ver calendario completo <ChevronRight />
          </Button>
        </RouterLink>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 py-8">
        <CardEvent
          v-if="data"
          v-for="event in data"
          :key="event.id"
          :event="event"
        />
        <div v-if="isPending" v-for="i in 3" :key="i" class="space-y-4">
          <Skeleton class="aspect-video w-full rounded-xl" />
          <div class="space-y-2">
            <Skeleton class="h-6 w-3/4" />
            <Skeleton class="h-4 w-1/2" />
          </div>
          <Skeleton class="h-10 w-full rounded-lg" />
        </div>
      </div>
    </div>
  </section>
</template>
