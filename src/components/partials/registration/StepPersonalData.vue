<script setup lang="ts">
import {
  User,
  IdCardLanyard,
  Phone,
  Mail,
  Calendar as CalendarIcon,
  Globe,
  Building2,
} from "lucide-vue-next";
import Label from "@/components/ui/label/Label.vue";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  DateFormatter,
  type DateValue,
  getLocalTimeZone,
} from "@internationalized/date";
import { GENDERS, NATIONALITIES, CITIES } from "@/lib/constants";
import { ref, watch } from "vue";

const props = defineProps<{
  modelValue: any;
  birthDateValue?: DateValue;
}>();

const emit = defineEmits<{
  (e: "update:modelValue", value: any): void;
  (e: "update:birthDateValue", value: DateValue | undefined): void;
}>();

const df = new DateFormatter("es-ES", {
  dateStyle: "long",
});

const internalBirthDate = ref<DateValue | undefined>(props.birthDateValue);

watch(
  () => props.birthDateValue,
  (newVal) => {
    internalBirthDate.value = newVal;
  },
);

function onDateUpdate(v: DateValue | undefined) {
  internalBirthDate.value = v;
  emit("update:birthDateValue", v);
}
</script>

<template>
  <div class="bg-white rounded-lg shadow p-6 w-full space-y-6">
    <div class="flex gap-2 mb-12">
      <User class="text-primary" />
      <div class="space-y-2">
        <h2 class="sm:text-lg lg:text-xl font-bold">Datos Personales</h2>
        <p class="text-muted-foreground">
          Ingresa tu información completa para el registro oficial.
        </p>
      </div>
    </div>

    <div>
      <div class="space-y-2">
        <Label> Nombre Completo </Label>
        <InputGroup class="py-6">
          <InputGroupInput
            v-model="modelValue.full_name"
            placeholder="Ej: Juan Perez"
          />
          <InputGroupAddon>
            <User />
          </InputGroupAddon>
        </InputGroup>
      </div>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div class="space-y-2 w-full">
        <Label> Cédula de Identidad </Label>
        <InputGroup class="py-6">
          <InputGroupInput
            v-model="modelValue.cedula"
            placeholder="Ej. 1.234.567"
          />
          <InputGroupAddon>
            <IdCardLanyard />
          </InputGroupAddon>
        </InputGroup>
      </div>
      <div class="space-y-2 w-full">
        <Label>Teléfono </Label>
        <InputGroup class="py-6">
          <InputGroupInput
            v-model="modelValue.phone"
            placeholder="+595 981 123 456"
          />
          <InputGroupAddon>
            <Phone />
          </InputGroupAddon>
        </InputGroup>
      </div>
    </div>

    <div>
      <div class="space-y-2">
        <Label>Correo Electrónico </Label>
        <InputGroup class="py-6">
          <InputGroupInput
            v-model="modelValue.email"
            placeholder="juan@ejemplo.com"
          />
          <InputGroupAddon>
            <Mail />
          </InputGroupAddon>
        </InputGroup>
      </div>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div class="space-y-2">
        <Label>Fecha de Nacimiento</Label>
        <Popover>
          <PopoverTrigger as-child>
            <Button
              variant="outline"
              class="w-full justify-between text-left font-normal py-4 px-4 h-auto shadow-none border-input hover:bg-transparent"
            >
              <div class="flex items-center gap-2">
                <CalendarIcon class="size-4 text-muted-foreground" />
                <span>{{
                  internalBirthDate
                    ? df.format(internalBirthDate.toDate(getLocalTimeZone()))
                    : "mm/dd/yyyy"
                }}</span>
              </div>
            </Button>
          </PopoverTrigger>
          <PopoverContent
            class="w-auto p-0 shadow-xl border-border bg-white"
            align="start"
          >
            <Calendar
              :model-value="internalBirthDate as any"
              layout="month-and-year"
              initial-focus
              @update:model-value="(v: any) => onDateUpdate(v)"
            />
          </PopoverContent>
        </Popover>
      </div>

      <div class="space-y-2">
        <Label>Sexo</Label>
        <RadioGroup v-model="modelValue.gender" class="flex h-[48px] gap-4">
          <div
            v-for="gender in GENDERS"
            :key="gender.value"
            class="flex-1 h-full"
          >
            <RadioGroupItem
              :value="gender.value"
              :id="gender.value"
              class="peer sr-only"
            />
            <Label
              :for="gender.value"
              class="flex h-full items-center justify-center gap-2 rounded-lg border-2 border-muted bg-popover p-2 peer-data-[state=checked]:border-primary peer-data-[state=checked]:text-primary [&:has([data-state=checked])]:border-primary cursor-pointer transition-colors"
            >
              <component :is="gender.icon" class="size-4" />
              <span>{{ gender.label }}</span>
            </Label>
          </div>
        </RadioGroup>
      </div>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div class="space-y-2">
        <Label>Nacionalidad</Label>
        <Select v-model="modelValue.nationality">
          <SelectTrigger class="py-6 shadow-none w-full">
            <div class="flex items-center gap-2">
              <Globe class="size-4 text-muted-foreground" />
              <SelectValue placeholder="Seleccionar" />
            </div>
          </SelectTrigger>
          <SelectContent>
            <SelectItem
              v-for="nation in NATIONALITIES"
              :key="nation.value"
              :value="nation.value"
            >
              {{ nation.label }}
            </SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div class="space-y-2">
        <Label>Ciudad</Label>
        <Select v-model="modelValue.city">
          <SelectTrigger class="py-6 shadow-none w-full">
            <div class="flex items-center gap-2">
              <Building2 class="size-4 text-muted-foreground" />
              <SelectValue placeholder="Seleccionar" />
            </div>
          </SelectTrigger>
          <SelectContent>
            <SelectItem
              v-for="city in CITIES"
              :key="city.value"
              :value="city.value"
            >
              {{ city.label }}
            </SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  </div>
</template>
