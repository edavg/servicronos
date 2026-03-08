<script setup lang="ts">
import Button from "@/components/ui/button/Button.vue";
import type { Event } from "@/types/extract";
import { ArrowRight } from "lucide-vue-next";
import { computed } from "vue";
import { RouterLink } from "vue-router";

const { registration_closes, currency, cost } =
  defineProps<
    Pick<Event, "registration_closes" | "currency" | "cost" | "slug">
  >();

const localCost = computed(() => cost?.toLocaleString("es-ES"));
</script>

<template>
  <div class="sticky bottom-0 right-0 left-0 py-4 shadow bg-white">
    <div class="container flex flex-wrap gap-6 items-center justify-between">
      <div class="flex items-start flex-wrap gap-6 font-bold">
        <div class="flex flex-col gap-1 shrink-0">
          <span class="text-card-foreground">CIERRE DE INSCRIPCIONES</span>
          <span>{{ registration_closes }}</span>
        </div>
        <div class="flex flex-col gap-1 shrink-0">
          <span class="text-card-foreground">VALOR DE INCRIPCIÓN</span>
          <span>{{ currency }} {{ localCost }}</span>
        </div>
      </div>
      <RouterLink :to="`/registration/${slug}`">
        <Button variant="action" size="lg" class="rounded-full px-12! py-6">
          <span>INSCRIBIRME AHORA</span>
          <ArrowRight />
        </Button>
      </RouterLink>
    </div>
  </div>
</template>
