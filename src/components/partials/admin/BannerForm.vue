<script setup lang="ts">
import { ref, watchEffect, onMounted } from "vue";
import { supabase } from "@/lib/supabase";
import type { Database } from "../../../../database.types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import ImageUpload from "@/components/ui/image-upload/ImageUpload.vue";
import { ArrowLeft, Save } from "lucide-vue-next";

type BannerInsert = Database["public"]["Tables"]["banners"]["Insert"];

const props = defineProps<{
  bannerId?: string | null;
}>();

const emit = defineEmits<{
  (e: "cancel"): void;
  (e: "saved"): void;
}>();

const form = ref<Partial<BannerInsert>>({
  title: "",
  subtitle: "",
  image_url: "",
  cta_text: "",
  cta_url: "",
  display_order: 0,
  is_active: true,
  event_id: null,
});

const isSaving = ref(false);
const events = ref<Array<{ id: string; name: string }>>([]);

onMounted(async () => {
  const { data } = await supabase.from("events").select("id, name");
  if (data) events.value = data;
});

watchEffect(async () => {
  if (props.bannerId) {
    const { data, error } = await supabase
      .from("banners")
      .select("*")
      .eq("id", props.bannerId)
      .single();

    if (!error && data) {
      form.value = data;
    }
  }
});

async function saveBanner() {
  isSaving.value = true;
  try {
    if (props.bannerId) {
      await supabase
        .from("banners")
        .update(form.value)
        .eq("id", props.bannerId);
    } else {
      await supabase.from("banners").insert([form.value as BannerInsert]);
    }
    emit("saved");
  } catch (error) {
    console.error("Error saving banner:", error);
  } finally {
    isSaving.value = false;
  }
}
</script>

<template>
  <div class="space-y-6">
    <div class="flex items-center gap-4 border-b pb-4">
      <Button variant="ghost" size="icon" @click="emit('cancel')">
        <ArrowLeft class="size-4" />
      </Button>
      <h2 class="text-xl font-semibold">
        {{ bannerId ? "Editar Banner" : "Nuevo Banner" }}
      </h2>
      <Button
        class="ml-auto flex gap-2"
        @click="saveBanner"
        :disabled="isSaving || !form.image_url"
      >
        <Save class="size-4" /> Guardar
      </Button>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-6 pb-20">
      <div class="space-y-2">
        <Label>Título</Label>
        <Input v-model="form.title" placeholder="Gran Maratón 2026" required />
      </div>

      <div class="space-y-2">
        <Label>Subtítulo</Label>
        <Input
          v-model="form.subtitle as string"
          placeholder="Inscripciones Abiertas..."
        />
      </div>

      <div class="space-y-2">
        <Label>Texto de Botón (CTA)</Label>
        <Input v-model="form.cta_text as string" placeholder="Inscribirme" />
      </div>

      <div class="space-y-2">
        <Label>URL de Destino</Label>
        <Input
          v-model="form.cta_url as string"
          placeholder="/eventos/maraton-2026"
        />
      </div>

      <div class="space-y-2">
        <Label>Orden de Visualización</Label>
        <Input type="number" v-model.number="form.display_order as number" />
      </div>

      <div class="space-y-2">
        <Label>Vincular a Evento (Opcional)</Label>
        <Select v-model="form.event_id">
          <SelectTrigger>
            <SelectValue placeholder="Seleccionar evento..." />
          </SelectTrigger>
          <SelectContent>
            <SelectItem :value="null">Ninguno</SelectItem>
            <SelectItem v-for="e in events" :key="e.id" :value="e.id">{{
              e.name
            }}</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div class="space-y-2 flex items-center gap-2 md:col-span-2 py-4">
        <Checkbox
          id="is-active"
          :checked="form.is_active!"
          v-model="form.is_active"
        />
        <Label for="is-active" class="cursor-pointer"
          >Banner Activo / Visible</Label
        >
      </div>

      <div class="space-y-2 md:col-span-2">
        <Label>Imagen del Banner (Requerido)</Label>
        <ImageUpload v-model="form.image_url" bucket="images" />
      </div>
    </div>
  </div>
</template>
