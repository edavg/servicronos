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
import { ArrowLeft, Save, Loader2, RefreshCw } from "lucide-vue-next";
import { toast } from "vue-sonner";

type TeamInsert = Database["public"]["Tables"]["teams"]["Insert"];

const props = defineProps<{
  teamId?: string | null;
}>();

const emit = defineEmits<{
  (e: "cancel"): void;
  (e: "saved"): void;
}>();

const form = ref<Partial<TeamInsert>>({
  name: "",
  slug: "",
  description: "",
  logo_url: null,
  is_active: true,
  primary_color: "",
  join_code: "",
});

const isSaving = ref(false);
const isLoading = ref(false);

watchEffect(async () => {
  if (props.teamId) {
    isLoading.value = true;
    const { data, error } = await supabase
      .from("teams")
      .select("*")
      .eq("id", props.teamId)
      .single();

    if (!error && data) {
      form.value = { ...data };
    }
    isLoading.value = false;
  }
});

async function generateSlug() {
  if (form.value.name && !form.value.slug) {
    form.value.slug = form.value.name
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, "")
      .replace(/[\s_-]+/g, "-")
      .replace(/^-+|-+$/g, "");
  }
}

async function saveTeam() {
  if (!form.value.name || !form.value.slug) return;

  isSaving.value = true;
  try {
    if (props.teamId) {
      const { error } = await supabase
        .from("teams")
        .update(form.value as any)
        .eq("id", props.teamId);
      if (error) throw error;
    } else {
      const { error } = await supabase
        .from("teams")
        .insert([form.value as any]);
      if (error) throw error;
    }
    emit("saved");
  } catch (error) {
    console.error("Error saving team:", error);
    toast.error("Error al guardar el equipo.");
  } finally {
    isSaving.value = false;
  }
}

async function regenerateJoinCode() {
  if (!props.teamId) return;

  const newCode = Math.random().toString(36).substring(2, 10).toUpperCase();

  try {
    const { error } = await supabase
      .from("teams")
      .update({ join_code: newCode })
      .eq("id", props.teamId);

    if (error) throw error;

    form.value.join_code = newCode;
    toast.success("Código de acceso actualizado");
  } catch (error) {
    console.error("Error regenerating code:", error);
    toast.error("Error al regenerar el código.");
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
        {{ teamId ? "Editar" : "Nuevo" }}
      </h2>
      <Button
        class="ml-auto flex gap-2"
        @click="saveTeam"
        :disabled="isSaving || isLoading"
      >
        <Loader2 v-if="isSaving" class="size-4 animate-spin" />
        <Save v-else class="size-4" />
        Guardar
      </Button>
    </div>

    <div v-if="isLoading" class="py-12 text-center text-muted-foreground">
      Cargando datos del equipo...
    </div>

    <div v-else class="grid grid-cols-1 md:grid-cols-2 gap-6 pb-20">
      <div class="space-y-2">
        <Label for="name">Nombre del Equipo</Label>
        <Input
          id="name"
          v-model="form.name"
          placeholder="Ej. Runaway Team"
          required
          @blur="generateSlug"
        />
      </div>

      <div class="space-y-2">
        <Label for="slug">Slug (URL del perfil)</Label>
        <Input
          id="slug"
          v-model="form.slug as string"
          placeholder="runaway-team"
          required
        />
      </div>

      <div class="space-y-2">
        <Label for="description">Descripción / Biografía</Label>
        <Textarea
          id="description"
          v-model="form.description as string"
          rows="4"
          placeholder="Información sobre el equipo, fundadores, lema..."
        />
      </div>

      <div v-if="teamId" class="space-y-2">
        <Label>Código de Acceso (Join Code)</Label>
        <div class="flex gap-2">
          <div
            class="flex-1 bg-muted/50 rounded-lg border px-3 py-2 font-mono text-sm flex items-center justify-between"
          >
            <span>{{ form.join_code || "Gnerando..." }}</span>
          </div>
          <Button
            variant="outline"
            size="icon"
            title="Regenerar código"
            @click="regenerateJoinCode"
          >
            <RefreshCw class="size-4" />
          </Button>
        </div>
        <p class="text-[10px] text-muted-foreground italic">
          Comparte este código para que otros atletas se unan a tu equipo.
        </p>
      </div>

      <div class="space-y-4">
        <Label>Logo del Equipo</Label>
        <ImageUpload v-model="form.logo_url" bucket="banners" />
      </div>

      <div class="space-y-4">
        <Label for="primary_color">Color del Equipo</Label>
        <div class="flex gap-3 items-center">
          <Input
            id="primary_color"
            type="color"
            v-model="form.primary_color as string"
            class="w-12 h-12 p-1 cursor-pointer"
          />
          <Input
            v-model="form.primary_color as string"
            placeholder="#000000"
            class="flex-1"
          />
        </div>
      </div>

      <div class="space-y-4 flex flex-col justify-end pb-4">
        <div class="flex items-center gap-2">
          <Checkbox
            id="is-active"
            :checked="form.is_active!"
            @update:checked="(val: boolean) => (form.is_active = val)"
          />
          <Label for="is-active" class="cursor-pointer">Equipo Activo</Label>
        </div>
      </div>
    </div>
  </div>
</template>
