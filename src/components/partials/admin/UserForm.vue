<script setup lang="ts">
import { ref, watchEffect } from "vue";
import { supabase } from "@/lib/supabase";
import { type Database } from "database.types";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  ArrowLeft,
  Save,
  User,
  IdCardLanyard,
  Phone,
  Building2,
  Globe,
  Calendar as CalendarIcon,
  Briefcase,
  FileText,
  Mail,
  Lock,
} from "lucide-vue-next";
import { USER_ROLES } from "@/constants/roles";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { createClient } from "@supabase/supabase-js";
import {
  DateFormatter,
  type DateValue,
  getLocalTimeZone,
  parseDate,
} from "@internationalized/date";
import { CITIES, GENDERS, NATIONALITIES } from "@/lib/constants";

type ProfileUpdate = Database["public"]["Tables"]["profiles"]["Update"];

const props = defineProps<{
  userId?: string | null;
}>();

const emit = defineEmits<{
  (e: "cancel"): void;
  (e: "saved"): void;
}>();

const form = ref<Partial<ProfileUpdate>>({
  full_name: "",
  cedula: "",
  city: "",
  country: "",
  role: USER_ROLES.RUNNER,
  phone: "",
  birth_date: null,
  gender: "",
  nationality: "",
  razon_social: "",
  ruc: "",
});

const isSaving = ref(false);
const authEmail = ref("");
const authPassword = ref("");
const userFeedback = ref("");
const birthDateValue = ref<DateValue>();

const df = new DateFormatter("es-ES", {
  dateStyle: "long",
});

watchEffect(async () => {
  if (props.userId) {
    const { data, error } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", props.userId)
      .single();

    if (!error && data) {
      form.value = { ...data };
      if (data.birth_date) {
        try {
          birthDateValue.value = parseDate(data.birth_date);
        } catch (e) {
          console.error("Error parsing birth date:", e);
        }
      }
    }
  }
});

async function saveUser() {
  isSaving.value = true;
  userFeedback.value = "";
  try {
    const profileData: ProfileUpdate = {
      full_name: form.value.full_name,
      cedula: form.value.cedula,
      city: form.value.city,
      country: form.value.country,
      role: form.value.role,
      phone: form.value.phone,
      birth_date: birthDateValue.value?.toString() || null,
      gender: form.value.gender,
      nationality: form.value.nationality,
      razon_social: form.value.razon_social,
      ruc: form.value.ruc,
    };

    if (props.userId) {
      const { error } = await supabase
        .from("profiles")
        .update(profileData as any)
        .eq("id", props.userId);

      if (error) throw error;
    } else {
      if (!authEmail.value || !authPassword.value) {
        throw new Error("El correo y la contraseña son obligatorios");
      }

      const tempClient = createClient(
        import.meta.env.VITE_SUPABASE_URL,
        import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY,
        { auth: { persistSession: false } },
      );

      const { data: authData, error: authError } = await tempClient.auth.signUp(
        {
          email: authEmail.value,
          password: authPassword.value,
          options: {
            data: {
              full_name: form.value.full_name,
              cedula: form.value.cedula,
              phone: form.value.phone,
            },
          },
        },
      );

      if (authError || !authData.user) {
        throw new Error(
          "No se pudo crear el usuario. " + (authError?.message || ""),
        );
      }

      const { error: profileError } = await supabase
        .from("profiles")
        .update(profileData as any)
        .eq("id", authData.user.id);

      if (profileError) throw profileError;
    }
    emit("saved");
  } catch (error: any) {
    console.error("Error saving user:", error);
    userFeedback.value = error.message;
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
        {{ userId ? "Editar Usuario" : "Nuevo Usuario" }}
      </h2>
      <Button
        variant="default"
        size="lg"
        class="ml-auto"
        @click="saveUser"
        :disabled="isSaving"
      >
        <Save v-if="!isSaving" class="size-4" />

        {{ isSaving ? "" : "Guardar" }}
      </Button>
    </div>

    <div
      v-if="userFeedback"
      class="bg-red-50 text-red-600 p-3 rounded-md text-sm"
    >
      {{ userFeedback }}
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-6 pb-20">
      <!-- Auth Section for New Users -->
      <template v-if="!userId">
        <div class="space-y-2">
          <Label>Correo Electrónico *</Label>
          <InputGroup class="py-6">
            <InputGroupInput
              v-model="authEmail"
              type="email"
              placeholder="correo@ejemplo.com"
            />
            <InputGroupAddon><Mail /></InputGroupAddon>
          </InputGroup>
        </div>
        <div class="space-y-2">
          <Label>Contraseña *</Label>
          <InputGroup class="py-6">
            <InputGroupInput
              v-model="authPassword"
              type="password"
              placeholder="Mínimo 6 caracteres"
            />
            <InputGroupAddon><Lock /></InputGroupAddon>
          </InputGroup>
        </div>
        <div class="col-span-1 md:col-span-2 border-t pt-2 my-2">
          <h3
            class="font-medium text-muted-foreground uppercase text-xs tracking-wider"
          >
            Datos del Perfil
          </h3>
        </div>
      </template>

      <!-- Profile Section -->
      <div class="space-y-2">
        <Label>Nombre Completo</Label>
        <InputGroup class="py-6">
          <InputGroupInput
            v-model="form.full_name as string"
            placeholder="Ej. Juan Pérez"
          />
          <InputGroupAddon><User /></InputGroupAddon>
        </InputGroup>
      </div>

      <div class="space-y-2">
        <Label>Cédula de Identidad</Label>
        <InputGroup class="py-6">
          <InputGroupInput
            v-model="form.cedula as string"
            placeholder="Ej. 1234567"
          />
          <InputGroupAddon><IdCardLanyard /></InputGroupAddon>
        </InputGroup>
      </div>

      <div class="space-y-2">
        <Label>Teléfono</Label>
        <InputGroup class="py-6">
          <InputGroupInput
            v-model="form.phone as string"
            placeholder="Ej. 0981123456"
          />
          <InputGroupAddon><Phone /></InputGroupAddon>
        </InputGroup>
      </div>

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
                  birthDateValue
                    ? df.format(birthDateValue.toDate(getLocalTimeZone()))
                    : "Seleccionar fecha"
                }}</span>
              </div>
            </Button>
          </PopoverTrigger>
          <PopoverContent
            class="w-auto p-0 shadow-xl border-border bg-white"
            align="start"
          >
            <Calendar
              v-model="birthDateValue"
              layout="month-and-year"
              initial-focus
            />
          </PopoverContent>
        </Popover>
      </div>

      <div class="space-y-2">
        <Label>Sexo</Label>
        <RadioGroup v-model="form.gender as string" class="flex h-[48px] gap-4">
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
              class="flex h-full items-center justify-center gap-2 rounded-lg border-2 border-muted bg-popover p-2 peer-data-[state=checked]:border-primary peer-data-[state=checked]:text-primary [&:has([data-state=checked])]:border-primary cursor-pointer hover:bg-muted/50"
            >
              <component :is="gender.icon" class="size-4" />
              <span>{{ gender.label }}</span>
            </Label>
          </div>
        </RadioGroup>
      </div>

      <div class="space-y-2">
        <Label>Nacionalidad</Label>
        <Select v-model="form.nationality as string">
          <SelectTrigger class="py-6 h-auto shadow-none">
            <div class="flex items-center gap-2">
              <Globe class="size-4 text-muted-foreground" />
              <SelectValue placeholder="Seleccionar nacionalidad..." />
            </div>
          </SelectTrigger>
          <SelectContent>
            <SelectItem
              v-for="nat in NATIONALITIES"
              :key="nat.value"
              :value="nat.value"
            >
              {{ nat.label }}
            </SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div class="space-y-2">
        <Label>Ciudad</Label>
        <Select v-model="form.city as string">
          <SelectTrigger class="py-6 h-auto shadow-none">
            <div class="flex items-center gap-2">
              <Building2 class="size-4 text-muted-foreground" />
              <SelectValue placeholder="Seleccionar ciudad..." />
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

      <div class="space-y-2">
        <Label>País</Label>
        <InputGroup class="py-6">
          <InputGroupInput
            v-model="form.country as string"
            placeholder="Ej. Paraguay"
          />
          <InputGroupAddon><Globe /></InputGroupAddon>
        </InputGroup>
      </div>

      <div class="space-y-2">
        <Label>RUC</Label>
        <InputGroup class="py-6">
          <InputGroupInput
            v-model="form.ruc as string"
            placeholder="Ej. 1234567-8"
          />
          <InputGroupAddon><FileText /></InputGroupAddon>
        </InputGroup>
      </div>

      <div class="space-y-2">
        <Label>Razón Social</Label>
        <InputGroup class="py-6">
          <InputGroupInput
            v-model="form.razon_social as string"
            placeholder="Ej. Empresa S.A."
          />
          <InputGroupAddon><Briefcase /></InputGroupAddon>
        </InputGroup>
      </div>

      <div class="space-y-2">
        <Label>Rol</Label>
        <Select v-model="form.role as string">
          <SelectTrigger class="py-6 h-auto shadow-none">
            <SelectValue placeholder="Seleccionar rol..." />
          </SelectTrigger>
          <SelectContent>
            <SelectItem :value="USER_ROLES.RUNNER">Runner</SelectItem>
            <SelectItem :value="USER_ROLES.ORGANIZER">Organizador</SelectItem>
            <SelectItem :value="USER_ROLES.ADMIN">Administrador</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  </div>
</template>
