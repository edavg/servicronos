<script setup lang="ts">
import { useEventBySlug } from "@/loaders";
import { computed } from "vue";
import { useNow } from "@vueuse/core";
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

const { data } = useEventBySlug();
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
  <EventHeader v-if="data && data.name" :name="data.name" />

  <main v-if="data">
    <EventHero
      v-if="data && data.name"
      :event="data"
      :countdown="countdown"
      :status="status"
      :formatted-date="formattedDate"
    />

    <section>
      <div class="container py-6 lg:py-12 flex flex-col lg:flex-row gap-6">
        <EventSpecs
          v-if="data && data.name"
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
    v-if="data && data.name"
    :registration_closes="formattedDate"
    :currency="data.currency || ''"
    :cost="data.cost"
    :slug="data.slug"
  />
</template>
