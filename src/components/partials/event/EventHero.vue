<script setup lang="ts">
import type { Event } from "@/types/extract";
import { Badge } from "@/components/ui/badge";
import { MapPin } from "lucide-vue-next";

defineProps<{
  event: Event;
  countdown: { days: number; hours: number; minutes: number } | null;
  status: string;
  formattedDate: string;
}>();
</script>

<template>
  <section>
    <div class="relative min-h-dvh flex flex-col justify-end py-12">
      <img
        :src="event.thumbnail_url || ''"
        width="2100"
        height="900"
        :alt="event.name"
        class="mx-auto absolute inset-0 size-full object-cover"
      />
      <div
        class="absolute inset-0 bg-linear-to-t from-dark/90 via-dark/60 to-dark/10"
      ></div>
      <div class="relative container">
        <div
          class="flex gap-6 flex-col lg:flex-row lg:items-end justify-between"
        >
          <div class="space-y-2 max-w-3xl text-white">
            <div class="flex gap-4">
              <Badge v-if="event.location" class="bg-black text-white">
                <MapPin class="shrink-0" />
                <span class="truncate">{{ event.location }}</span>
              </Badge>
            </div>
            <h1 class="text-4xl md:text-5xl xl:text-6xl font-bold">
              {{ event.name }}
            </h1>
            <p class="text-lg">
              {{ event.description }}
            </p>
          </div>

          <div
            v-if="countdown && status === 'open'"
            class="relative max-w-fit select-none pointer-events-none flex gap-2 text-center shrink-0 items-center justify-center px-6 py-2 rounded-lg text-white bg-white/10 border border-white/10 backdrop-blur-sm"
          >
            <div class="flex flex-col">
              <span class="text-3xl md:text-xl font-bold text-accent">{{
                countdown.days
              }}</span>
              <span class="text-[10px] uppercase tracking-widest">Días</span>
            </div>
            <div class="font-bold pb-4">:</div>
            <div class="flex flex-col">
              <span class="text-3xl md:text-xl font-bold">{{
                countdown.hours.toString().padStart(2, "0")
              }}</span>
              <span class="text-[10px] uppercase tracking-widest">HRS</span>
            </div>
            <div class="font-bold pb-4">:</div>
            <div class="flex flex-col">
              <span class="text-3xl md:text-xl font-bold">{{
                countdown.minutes.toString().padStart(2, "0")
              }}</span>
              <span class="text-[10px] uppercase tracking-widest">Min</span>
            </div>
            <div class="flex flex-col text-[10px] items-end pl-4">
              <span>LARGADA</span>
              <span class="font-bold">{{ formattedDate }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
