<script setup lang="ts">
import { Check, HelpCircle } from "lucide-vue-next";
import { Button } from "@/components/ui/button";
import { RouterLink } from "vue-router";
import { ArrowLeft } from "lucide-vue-next";
import type { Event } from "@/types/extract";
import {
  Stepper,
  StepperIndicator,
  StepperItem,
  StepperSeparator,
  StepperTitle,
  StepperTrigger,
} from "@/components/ui/stepper";

defineProps<Pick<Event, "slug">>();

const steps = [
  {
    step: 1,
    title: "DATOS",
    icon: Check,
  },
  {
    step: 2,
    title: "EQUIPO",
    icon: Check,
  },
  {
    step: 3,
    title: "COMPETENCIA",
    icon: Check,
  },
  {
    step: 4,
    title: "PAGO",
    icon: Check,
  },
];
</script>

<template>
  <header>
    <div class="bg-white text-sm md:text-base shadow">
      <div
        class="flex max-md:flex-wrap gap-6 items-center justify-between container py-4"
      >
        <RouterLink :to="`/eventos/${slug}`">
          <Button variant="ghost">
            <ArrowLeft />
            <span
              class="text-xl font-black -tracking-widest select-none pointer-events-none"
              >SERVI<span class="text-primary">CRONOS</span></span
            >
          </Button>
        </RouterLink>
        <Stepper
          class="max-md:shrink-0 max-md:order-last flex w-full items-start gap-2"
        >
          <StepperItem
            v-for="item in steps"
            :key="item.step"
            :step="item.step"
            v-slot="{ state }"
            class="relative flex w-full flex-col items-center justify-center"
          >
            <StepperTrigger>
              <StepperIndicator class="bg-muted">
                <Check v-if="state === 'completed'" class="w-4 h-4" />
                <span v-else>{{ item.step }}</span>
              </StepperIndicator>
            </StepperTrigger>
            <StepperSeparator
              v-if="item.step !== steps[steps.length - 1]?.step"
              class="absolute left-[calc(50%+20px)] right-[calc(-50%+10px)] top-5 block h-0.5 shrink-0 rounded-full bg-muted group-data-[state=completed]:bg-muted"
            />
            <div class="flex flex-col items-center">
              <StepperTitle>
                {{ item.title }}
              </StepperTitle>
            </div>
          </StepperItem>
        </Stepper>
        <div class="flex items-center gap-2">
          <Button variant="ghost" class="text-sm text-black/60 uppercase">
            <HelpCircle />
            Ayuda
          </Button>
        </div>
      </div>
    </div>
  </header>
</template>
