<script setup lang="ts">
import { useEventBySlug } from "@/loaders";
import { computed } from "vue";
import { useNow } from "@vueuse/core";
import { Skeleton } from "@/components/ui/skeleton";
import {
  eventStatus,
  formatEventDate,
  formatStartTime,
  calculateCountdown,
} from "@/lib/utils";
import EventHeader from "@/components/partials/event/eventHeader.vue";
import EventFooter from "@/components/partials/event/eventFooter.vue";
import EventHero from "@/components/partials/event/EventHero.vue";
import EventSpecs from "@/components/partials/event/EventSpecs.vue";
import EventServices from "@/components/partials/event/EventServices.vue";
import EventSchedule from "@/components/partials/event/EventSchedule.vue";
import EventFAQ from "@/components/partials/event/EventFAQ.vue";

const { data, isPending, isLoading } = useEventBySlug();
const now = useNow();

const formattedDate = computed(() => formatEventDate(data.value?.event_date));

const countdown = computed(() =>
  calculateCountdown(data.value?.event_date, now.value),
);

const status = eventStatus({ event: data.value });

const formattedStartTime = computed(() =>
  formatStartTime(data.value?.start_time),
);
</script>

<template>
  <div v-if="isPending || isLoading" class="min-h-screen flex flex-col">
    <!-- Header Skeleton -->
    <div class="bg-white border-b">
      <div class="container py-4 md:py-6 flex items-center justify-between">
        <Skeleton class="h-10 w-48" />
        <div class="flex items-center gap-4">
          <Skeleton class="h-6 w-32 hidden md:block" />
          <Skeleton class="h-8 w-8 rounded-full" />
        </div>
      </div>
    </div>

    <!-- Hero Skeleton -->
    <div
      class="relative min-h-dvh flex flex-col justify-end py-12 bg-slate-200 animate-pulse"
    >
      <div class="container relative space-y-6">
        <Skeleton class="h-6 w-24 bg-white/20" />
        <Skeleton class="h-12 md:h-16 xl:h-20 w-3/4 max-w-2xl bg-white/30" />
        <div class="space-y-2">
          <Skeleton class="h-5 w-full max-w-xl bg-white/20" />
          <Skeleton class="h-5 w-5/6 max-w-lg bg-white/20" />
        </div>
      </div>
    </div>

    <!-- Specs/Services Skeleton -->
    <div class="container py-6 lg:py-12 flex flex-col lg:flex-row gap-6">
      <Skeleton class="h-[400px] flex-1 rounded-xl" />
      <Skeleton class="h-[400px] w-full lg:w-1/3 rounded-xl" />
    </div>

    <!-- Footer Skeleton -->
    <div
      class="sticky bottom-0 left-0 right-0 bg-white py-4 border-t shadow-lg"
    >
      <div class="container flex items-center justify-between">
        <div class="flex gap-8">
          <div class="space-y-2">
            <Skeleton class="h-3 w-32" />
            <Skeleton class="h-5 w-24" />
          </div>
          <div class="space-y-2">
            <Skeleton class="h-3 w-32" />
            <Skeleton class="h-5 w-24" />
          </div>
        </div>
        <Skeleton class="h-14 w-56 rounded-full" />
      </div>
    </div>
  </div>

  <template v-else-if="data">
    <EventHeader v-if="data.name" :name="data.name" />

    <main>
      <EventHero
        v-if="data.name"
        :event="data"
        :countdown="countdown"
        :status="status"
        :formatted-date="formattedDate"
      />

      <section>
        <div class="container py-6 lg:py-12 flex flex-col lg:flex-row gap-6">
          <EventSpecs
            v-if="data.name"
            :event="data"
            :formatted-start-time="formattedStartTime"
          />
          <EventServices />
        </div>

        <EventSchedule />

        <EventFAQ />
      </section>
    </main>

    <EventFooter
      v-if="data.name"
      :registration_closes="formattedDate"
      :currency="data.currency || ''"
      :cost="data.cost"
      :slug="data.slug"
    />
  </template>
</template>
