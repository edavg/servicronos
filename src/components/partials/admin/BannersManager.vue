<script lang="ts">
import { defineColadaLoader } from "vue-router/experimental/pinia-colada";
import { supabase } from "@/lib/supabase";

const useBanner = defineColadaLoader({
  async query() {
    const { data, error } = await supabase
      .from("banners")
      .select("*")
      .order("display_order", { ascending: true });

    if (error) throw new Error(error.message);
    return data;
  },
  key: ["dashboard", "banner"],
});
</script>

<script setup lang="ts">
import { ref } from "vue";

import { Button } from "@/components/ui/button";
import { Plus, Edit2 } from "lucide-vue-next";
import BannerForm from "./BannerForm.vue";

const { data: banners, isPending, refresh } = useBanner();

const editingBannerId = ref<string | null>(null);
const isCreating = ref(false);

function editBanner(id: string) {
  editingBannerId.value = id;
}

function createBanner() {
  isCreating.value = true;
}

function handleCancel() {
  editingBannerId.value = null;
  isCreating.value = false;
}

async function handleSaved() {
  handleCancel();
  refresh();
}
</script>

<template>
  <div v-if="editingBannerId || isCreating">
    <BannerForm
      :banner-id="editingBannerId"
      @cancel="handleCancel"
      @saved="handleSaved"
    />
  </div>
  <div v-else class="space-y-6">
    <div class="flex items-center justify-between">
      <div>
        <h2 class="text-2xl font-bold tracking-tight">Banners</h2>
        <p class="text-muted-foreground">
          Administra los banners promocionales del inicio.
        </p>
      </div>
      <Button @click="createBanner" class="gap-2">
        <Plus class="size-4" /> Nuevo Banner
      </Button>
    </div>

    <div v-if="isPending" class="py-12 text-center text-muted-foreground">
      Cargando banners...
    </div>
    <div
      v-else-if="banners.length === 0"
      class="py-12 text-center border rounded-lg bg-white"
    >
      <p class="text-muted-foreground">No hay banners registrados.</p>
    </div>
    <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div
        v-for="banner in banners"
        :key="banner.id"
        class="border rounded-lg bg-white overflow-hidden shadow-sm flex flex-col relative"
        :class="{ 'opacity-60': !banner.is_active }"
      >
        <div
          class="absolute top-2 right-2 bg-black/50 text-white text-xs px-2 py-1 rounded z-10"
          v-if="!banner.is_active"
        >
          Inactivo
        </div>
        <div class="aspect-video w-full bg-muted relative">
          <img
            v-if="banner.image_url"
            :src="banner.image_url"
            class="object-cover w-full h-full"
          />
          <div
            v-else
            class="absolute inset-0 flex items-center justify-center text-muted-foreground text-sm"
          >
            Sin imagen
          </div>
        </div>
        <div class="p-4 flex-1 flex flex-col">
          <h3 class="font-semibold line-clamp-1 text-lg mb-1">
            {{ banner.title }}
          </h3>
          <p class="text-xs text-muted-foreground mb-4">
            Orden: {{ banner.display_order }} | Evento ID:
            {{ banner.event_id || "Ninguno" }}
          </p>
          <div class="mt-auto flex justify-end gap-2 pt-4 border-t">
            <Button variant="outline" size="sm" @click="editBanner(banner.id)">
              <Edit2 class="size-4 mr-2" /> Editar
            </Button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
