<script setup lang="ts">
import { ref } from "vue";
import { supabase } from "@/lib/supabase";
import { Button } from "@/components/ui/button";
import { Loader, UploadCloud } from "lucide-vue-next";
import { v4 as uuidv4 } from "uuid";

const props = defineProps<{
  modelValue?: string | null;
  bucket?: string;
  label?: string;
}>();

const emit = defineEmits<{
  (e: "update:modelValue", value: string | null): void;
}>();

const isUploading = ref(false);
const errorMsg = ref<string | null>(null);

const bucketName = props.bucket || "images"; // Assumes default bucket "images"

async function uploadFile(event: Event) {
  const target = event.target as HTMLInputElement;
  if (!target.files || target.files.length === 0) return;

  const file = target.files[0];
  if (!file) return;
  const fileExt = file.name.split(".").pop();
  const fileName = `${uuidv4()}.${fileExt}`;
  const filePath = `${fileName}`;

  isUploading.value = true;
  errorMsg.value = null;

  try {
    const { error: uploadError } = await supabase.storage
      .from(bucketName)
      .upload(filePath, file);

    if (uploadError) throw uploadError;

    const { data } = supabase.storage.from(bucketName).getPublicUrl(filePath);

    emit("update:modelValue", data.publicUrl);
  } catch (error: any) {
    errorMsg.value = error.message || "Error al subir la imagen.";
  } finally {
    isUploading.value = false;
  }
}

function removeImage() {
  emit("update:modelValue", null);
}
</script>

<template>
  <div class="space-y-4 w-full">
    <label v-if="label" class="text-sm font-medium leading-none">{{
      label
    }}</label>

    <div
      v-if="!modelValue"
      class="border-2 border-dashed border-muted-foreground/25 rounded-lg p-6 flex flex-col items-center justify-center text-center gap-2 hover:bg-muted/50 transition-colors w-full relative"
    >
      <input
        type="file"
        accept="image/*"
        class="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
        @change="uploadFile"
        :disabled="isUploading"
      />
      <div
        v-if="!isUploading"
        class="flex flex-col items-center pointer-events-none"
      >
        <UploadCloud class="size-8 text-muted-foreground mb-2" />
        <p class="text-sm font-medium">Haz clic o arrastra una imagen aquí</p>
        <p class="text-xs text-muted-foreground mt-1">
          PNG, JPG, WEBP hasta 5MB
        </p>
      </div>
      <div v-else class="flex flex-col items-center pointer-events-none gap-2">
        <Loader class="size-6 animate-spin text-primary" />
        <p class="text-sm">Subiendo...</p>
      </div>
    </div>

    <div
      v-else
      class="relative w-full rounded-lg overflow-hidden border bg-muted group"
    >
      <img
        :src="modelValue"
        alt="Uploaded Image"
        class="w-full h-auto object-cover max-h-[300px]"
      />
      <div
        class="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center"
      >
        <Button variant="destructive" size="sm" @click="removeImage">
          Eliminar
        </Button>
      </div>
    </div>
    <p v-if="errorMsg" class="text-sm text-destructive">{{ errorMsg }}</p>
  </div>
</template>
