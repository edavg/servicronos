<script setup lang="ts">
import { computed } from "vue";
import { Button } from "@/components/ui/button";
import { Card, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Eye, MapPin } from "lucide-vue-next";
import type { Event } from "@/types/extract";
import { eventStatus } from "@/lib/utils";

const props = defineProps<{ event: Event }>();

const status = eventStatus(props);

// Texto del botón según el estado
const buttonText = computed(() => {
  switch (status.value) {
    case "open":
      return "INSCRIBIRME";
    case "full":
      return "Cupos llenos";
    case "closed":
      return "VER TIEMPOS";
    case "upcoming":
      return "Próximamente";
    default:
      return "Ver detalles";
  }
});

const buttonVariant = computed(() => {
  switch (status.value) {
    case "open":
      return "default";
    case "full":
      return "outline";
    case "closed":
      return "outline";
    case "upcoming":
      return "outline";
    default:
      return "default";
  }
});

const badgeText = computed(() => {
  switch (status.value) {
    case "open":
      return "Últimos cupos";
    case "full":
      return "AGOTADO";
    case "closed":
      return "RESULTADOS";
    case "upcoming":
      return "Próximamente";
    default:
      return "Ver detalles";
  }
});

// Formatear fecha
const formattedDate = computed(() => {
  if (!props.event.event_date) return "";
  const date = new Date(props.event.event_date).toLocaleDateString("es-ES", {
    day: "numeric",
    month: "short",
  });

  return [...date.split(" ")];
});
</script>

<template>
  <Card class="overflow-hidden group flex flex-col h-full bg-white pt-0 gap-4">
    <!-- Imagen del evento -->
    <div class="relative aspect-video overflow-hidden">
      <img
        :src="event.thumbnail_url || '/placeholder-event.jpg'"
        :alt="event.name"
        class="object-cover w-full h-full"
      />
      <div class="absolute top-2 left-2 right-2 flex justify-between gap-2">
        <Badge
          v-if="event.location"
          variant="location"
          class="max-w-40 justify-start"
        >
          <MapPin class="shrink-0" />
          <span class="truncate">{{ event.location }}</span>
        </Badge>
        <Badge
          v-if="event.distance_km"
          :variant="status === 'closed' ? 'results' : 'default'"
          rounded="sm"
        >
          {{ badgeText }}
        </Badge>
      </div>
    </div>

    <CardHeader class="px-4">
      <div class="flex justify-between items-start gap-2">
        <CardTitle class="text-xl text-black line-clamp-2">
          {{ event.name }}
        </CardTitle>
        <div
          class="flex flex-col bg-muted py-1 px-3 rounded-sm items-center gap-0.5"
        >
          <span class="text-xs">{{ formattedDate[1]?.toUpperCase() }}</span>
          <span class="font-bold text-black"> {{ formattedDate[0] }}</span>
        </div>
      </div>
    </CardHeader>
    <CardFooter>
      <RouterLink :to="`/eventos/${event.slug}`" class="w-full">
        <Button :variant="buttonVariant" class="w-full" size="lg">
          {{ buttonText }} <Eye v-if="status === 'closed'" />
        </Button>
      </RouterLink>
    </CardFooter>
  </Card>
</template>
