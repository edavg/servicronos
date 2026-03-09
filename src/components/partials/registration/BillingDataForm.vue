<script setup lang="ts">
import { ScrollText, NotepadText, Building } from "lucide-vue-next";
import Label from "@/components/ui/label/Label.vue";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";

defineProps<{
  modelValue: any;
  deseaFactura: boolean;
}>();

const emit = defineEmits<{
  (e: "update:deseaFactura", value: boolean): void;
}>();
</script>

<template>
  <section>
    <div class="container flex gap-6 py-6">
      <div class="bg-white rounded-lg shadow p-6 w-full space-y-6">
        <div class="flex gap-6 justify-between">
          <div class="flex gap-2">
            <ScrollText class="text-primary" />
            <h2 class="sm:text-lg lg:text-xl font-bold">
              Datos de Facturación
            </h2>
          </div>
          <div class="flex gap-2">
            <Label>¿Desea factura?</Label>
            <Switch
              :checked="deseaFactura"
              @update:checked="(v: boolean) => emit('update:deseaFactura', v)"
            />
          </div>
        </div>
        <Separator />

        <div
          :class="
            !deseaFactura ? 'opacity-30 pointer-events-none select-none' : ''
          "
          class="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          <div class="space-y-2">
            <Label> RUC </Label>
            <InputGroup class="py-6">
              <InputGroupInput
                v-model="modelValue.ruc"
                placeholder="Ej. 1234567-8"
              />
              <InputGroupAddon>
                <NotepadText />
              </InputGroupAddon>
            </InputGroup>
          </div>
          <div class="space-y-2">
            <Label> Razón Social </Label>
            <InputGroup class="py-6">
              <InputGroupInput
                v-model="modelValue.razon_social"
                placeholder="Ej. Empresa S.A."
              />
              <InputGroupAddon>
                <Building />
              </InputGroupAddon>
            </InputGroup>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
