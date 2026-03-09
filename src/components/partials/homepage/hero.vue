<script setup lang="ts">
import Button from "@/components/ui/button/Button.vue";
import { Badge } from "@/components/ui/badge";
import { Circle } from "lucide-vue-next";
import { Skeleton } from "@/components/ui/skeleton";
import { useBannerData } from "@/loaders";

const { data, isPending } = useBannerData();
</script>

<template>
  <section>
    <div class="container py-6">
      <div v-if="isPending">
        <div class="relative rounded-lg overflow-hidden bg-muted animate-pulse">
          <div
            class="w-full min-h-92 sm:min-h-80 md:min-h-96 lg:min-h-108 xl:min-h-122 flex flex-col"
          >
            <div
              class="absolute inset-0 bg-linear-to-r from-black/40 via-black/20 to-transparent"
            >
              <div
                class="max-w-xl flex flex-col h-full justify-center px-6 py-12 lg:p-12 xl:p-16 space-y-6 lg:space-y-8"
              >
                <div class="space-y-4">
                  <Skeleton class="h-10 md:h-12 xl:h-14 w-full bg-white/20" />
                  <Skeleton class="h-10 md:h-12 xl:h-14 w-3/4 bg-white/20" />
                </div>
                <div class="space-y-2">
                  <Skeleton class="h-4 lg:h-5 w-full bg-white/10" />
                  <Skeleton class="h-4 lg:h-5 w-5/6 bg-white/10" />
                </div>
                <div class="pt-2">
                  <Skeleton
                    class="h-12 w-48 rounded-md bg-white/20 max-sm:w-full"
                  />
                </div>
              </div>
            </div>
            <Skeleton
              class="absolute top-4 right-4 h-6 w-24 rounded-full bg-white/20"
            />
          </div>
        </div>
      </div>
      <div v-else-if="data">
        <div
          v-for="banner in data"
          :key="banner.id"
          class="relative rounded-lg overflow-hidden"
        >
          <img
            :src="banner.image_url"
            alt=""
            class="absolute inset-0 size-full object-cover"
            loading="eager"
          />
          <div
            class="relative h-full text-primary-foreground bg-linear-to-r from-black/80 via-black/40 to-transparent"
          >
            <div
              class="max-w-xl flex flex-col h-full justify-center px-6 py-12 lg:p-12 xl:p-16 space-y-6 lg:space-y-8"
            >
              <h1 class="text-5xl md:text-6xl xl:text-7xl">
                {{ banner.title }}
              </h1>
              <p class="lg:text-lg text-base text-white/80">
                {{ banner.subtitle }}
              </p>
              <div>
                <RouterLink
                  v-if="banner.cta_text && banner.event?.slug"
                  :to="`/registration/${banner.event.slug}`"
                >
                  <Button variant="action" size="lg" class="max-sm:w-full">
                    {{ banner.cta_text }}
                  </Button>
                </RouterLink>
              </div>
            </div>
          </div>
          <Badge
            variant="default"
            class="absolute top-4 right-4"
            v-if="banner.is_active"
          >
            <Circle class="fill-current size-2! animate-pulse" /> En vivo
          </Badge>
        </div>
      </div>
    </div>
  </section>
</template>
