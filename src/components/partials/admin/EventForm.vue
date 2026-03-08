<script setup lang="ts">
import { ref, watchEffect } from "vue";
import { supabase } from "@/lib/supabase";
import type { Database } from "../../../../database.types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import ImageUpload from "@/components/ui/image-upload/ImageUpload.vue";
import { ArrowLeft, Save } from "lucide-vue-next";

type EventInsert = Database["public"]["Tables"]["events"]["Insert"];

const props = defineProps<{
  eventId?: string | null;
}>();

const emit = defineEmits<{
  (e: "cancel"): void;
  (e: "saved"): void;
}>();

const form = ref<Partial<EventInsert>>({
  name: "",
  slug: "",
  description: "",
  event_date: new Date().toISOString().slice(0, 16),
  start_time: "07:00",
  distance_km: 5,
  location: "",
  city: "",
  cost: 0,
  currency: "PYG",
  registration_opens: null,
  registration_closes: new Date().toISOString().slice(0, 16),
  status: "published",
  is_featured: false,
  banner_url: null,
  thumbnail_url: null,
  race_type: "Maratón",
  max_participants: 1000,
  difficulty: "",
  ramp: "",
  terrain_type: "",
});

const isSaving = ref(false);

watchEffect(async () => {
  if (props.eventId) {
    const { data, error } = await supabase
      .from("events")
      .select("*")
      .eq("id", props.eventId)
      .single();

    if (!error && data) {
      form.value = data;
    }
  }
});

async function saveEvent() {
  isSaving.value = true;
  try {
    if (props.eventId) {
      await supabase
        .from("events")
        .update(form.value as any)
        .eq("id", props.eventId);
    } else {
      await supabase.from("events").insert([form.value as any]);
    }
    emit("saved");
  } catch (error) {
    console.error("Error saving event:", error);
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
        {{ eventId ? "Editar Evento" : "Nuevo Evento" }}
      </h2>
      <Button
        class="ml-auto flex gap-2"
        @click="saveEvent"
        :disabled="isSaving"
      >
        <Save class="size-4" /> Guardar
      </Button>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-6 pb-20">
      <div class="space-y-2">
        <Label>Nombre del Evento</Label>
        <Input
          v-model="form.name"
          placeholder="Ej. Maratón de la Ciudad"
          required
        />
      </div>

      <div class="space-y-2">
        <Label>Slug (URL amistosa)</Label>
        <Input
          v-model="form.slug as string"
          placeholder="maraton-ciudad-2026"
          required
        />
      </div>

      <div class="space-y-2">
        <Label>Fecha del Evento</Label>
        <Input type="datetime-local" v-model="form.event_date" required />
      </div>

      <div class="space-y-2">
        <Label>Hora de Inicio</Label>
        <Input type="time" v-model="form.start_time" required />
      </div>

      <div class="space-y-2">
        <Label>Ubicación (Lugar)</Label>
        <Input
          v-model="form.location"
          placeholder="Costanera de Asunción"
          required
        />
      </div>

      <div class="space-y-2">
        <Label>Ciudad</Label>
        <Input v-model="form.city" placeholder="Asunción" required />
      </div>

      <div class="space-y-2">
        <Label>Tipo de Carrera</Label>
        <Input
          v-model="form.race_type as string"
          placeholder="Maratón, Trail, etc."
        />
      </div>

      <div class="space-y-2">
        <Label>Distancia (KM)</Label>
        <Input type="number" step="any" v-model="form.distance_km" required />
      </div>

      <div class="space-y-2">
        <Label>Costo (Moneda)</Label>
        <div class="flex gap-2">
          <Input type="number" v-model="form.cost as any" class="flex-1" />
          <Input
            v-model="form.currency as string"
            class="w-24"
            placeholder="PYG"
          />
        </div>
      </div>

      <div class="space-y-2">
        <Label>Cierre de Inscripciones</Label>
        <Input
          type="datetime-local"
          v-model="form.registration_closes"
          required
        />
      </div>

      <div class="space-y-2">
        <Label>Cantidad de participantes</Label>
        <Input
          type="number"
          v-model="form.max_participants as number"
          required
        />
      </div>
      <div class="space-y-2">
        <Label>Dificultad</Label>
        <Input v-model="form.difficulty as string" required />
      </div>
      <div class="space-y-2">
        <Label>Desnivel</Label>
        <Input v-model="form.ramp as string" required />
      </div>
      <div class="space-y-2">
        <Label>Tipo de terreno</Label>
        <Input v-model="form.terrain_type as string" required />
      </div>

      <div class="space-y-2 flex items-center gap-2 md:col-span-2 pt-2">
        <Checkbox
          id="is-featured"
          :checked="form.is_featured!"
          @update:checked="(val: boolean) => (form.is_featured = val)"
        />
        <Label for="is-featured" class="cursor-pointer"
          >Marcar como evento destacado</Label
        >
      </div>

      <div class="space-y-2 md:col-span-2">
        <Label>Descripción</Label>
        <Textarea
          v-model="form.description as string"
          rows="5"
          placeholder="Detalles del evento..."
        />
      </div>

      <div class="space-y-2">
        <Label>Banner Horizontal (Recomendado 1920x800)</Label>
        <ImageUpload v-model="form.banner_url" bucket="banners" />
      </div>

      <div class="space-y-2">
        <Label>Imagen Miniatura (Recomendado 800x800)</Label>
        <ImageUpload v-model="form.thumbnail_url" bucket="banners" />
      </div>
    </div>
  </div>
</template>
