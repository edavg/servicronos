<script lang="ts" setup>
import Button from "@/components/ui/button/Button.vue";
import { ArrowLeft, Share2 } from "lucide-vue-next";
import { RouterLink } from "vue-router";

const props = defineProps<{
  name: string;
}>();
</script>

<template>
  <header>
    <div class="bg-white text-sm md:text-base">
      <div
        class="flex items-center flex-wrap justify-between container py-4 md:py-6"
      >
        <RouterLink to="/">
          <Button variant="ghost">
            <ArrowLeft /> <span>{{ name }}</span>
          </Button>
        </RouterLink>
        <div class="flex items-center gap-2">
          <Button variant="ghost" class="text-card-foreground uppercase">
            Detalles del evento
          </Button>
          <Share2 />
        </div>
      </div>
    </div>
  </header>
</template>
