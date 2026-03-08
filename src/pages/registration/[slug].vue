<script setup lang="ts">
import RegistrationHeader from "@/components/partials/registration/registrationHeader.vue";
import { useRegistrationBySlug } from "@/loaders";
import Run from "@/assets/run.svg";
import {
  Building2,
  Calendar as CalendarIcon,
  Globe,
  IdCardLanyard,
  Mail,
  MapPin,
  MapPinned,
  Phone,
  User,
  ScrollText,
  Building,
  NotepadText,
  ArrowRight,
  AlertCircle,
  Info,
  Users as UsersIcon,
  Plus,
  X,
  Pencil,
  Trash2,
  Loader,
} from "lucide-vue-next";
import {
  // eventStatus,
  formatEventDate,
} from "@/lib/utils";
import Badge from "@/components/ui/badge/Badge.vue";
import Button from "@/components/ui/button/Button.vue";
import Label from "@/components/ui/label/Label.vue";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import Input from "@/components/ui/input/Input.vue";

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
import { Calendar } from "@/components/ui/calendar";
import {
  DateFormatter,
  type DateValue,
  getLocalTimeZone,
} from "@internationalized/date";
import { ref, watchEffect } from "vue";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import RegistrationFooter from "@/components/partials/registration/registrationFooter.vue";
import { CITIES, GENDERS, NATIONALITIES, RELATIONSHIPS } from "@/lib/constants";
import { Skeleton } from "@/components/ui/skeleton";
import { useAuthStore } from "@/stores/auth";
import { parseDate } from "@internationalized/date";
import { supabase } from "@/lib/supabase";
import type { EmergencyContact } from "@/types/extract";
import DeleteContactDialog from "@/components/partials/registration/DeleteContactDialog.vue";

const { data, isPending } = useRegistrationBySlug();

const authStore = useAuthStore();

const formData = ref({
  full_name: "",
  cedula: "",
  phone: "",
  email: "",
  birth_date: "",
  gender: "",
  nationality: "",
  city: "",
  wants_invoice: false,
  ruc: "",
  razon_social: "",
});
const emergencyContacts = ref<EmergencyContact[]>([]);
const isAddingContact = ref(false);
const isSavingContact = ref(false);
const editingContactId = ref<string | null>(null);
const fetchedContacts = ref(false);
const contactToDelete = ref<string | null>(null);
watchEffect(() => {
  if (authStore.profile) {
    formData.value.full_name = authStore.profile.full_name || "";
    formData.value.cedula = authStore.profile.cedula || "";
    formData.value.phone = authStore.profile.phone || "";
    formData.value.city = authStore.profile.city || "";
    formData.value.nationality = authStore.profile.nationality || "";
    formData.value.gender = authStore.profile.gender || GENDERS[0].value;
    formData.value.ruc = authStore.profile.ruc || "";
    formData.value.razon_social = authStore.profile.razon_social || "";

    if (authStore.profile.birth_date) {
      try {
        value.value = parseDate(authStore.profile.birth_date);
      } catch (e) {
        console.error("Error parsing date", e);
      }
    }
  }

  if (authStore.user) {
    formData.value.email = authStore.user.email || "";
    if (!fetchedContacts.value) {
      fetchEmergencyContacts();
      fetchedContacts.value = true;
    }
  }
});

const newContact = ref<EmergencyContact>({
  full_name: "",
  country_code: "+595",
  phone: "",
  relationship: "",
});

async function fetchEmergencyContacts() {
  if (!authStore.user) return;
  const { data } = await supabase
    .from("emergency_contacts")
    .select("*")
    .eq("user_id", authStore.user.id);
  if (data) {
    emergencyContacts.value = data;
  }
}

function openAddContact() {
  if (emergencyContacts.value.length >= 3) return;
  newContact.value = {
    full_name: "",
    country_code: "+595",
    phone: "",
    relationship: "",
  };
  editingContactId.value = null;
  isAddingContact.value = true;
}

function openEditContact(contact: EmergencyContact) {
  newContact.value = { ...contact };
  editingContactId.value = contact.id as string;
  isAddingContact.value = true;
}

async function saveContact() {
  isSavingContact.value = true;
  try {
    const payload: EmergencyContact = {
      full_name: newContact.value.full_name,
      country_code: newContact.value.country_code,
      phone: newContact.value.phone,
      relationship: newContact.value.relationship,
      user_id: authStore.user?.id,
    };

    if (editingContactId.value) {
      await supabase
        .from("emergency_contacts")
        .update(payload)
        .eq("id", editingContactId.value);
    } else {
      await supabase.from("emergency_contacts").insert([payload] as any);
    }
    await fetchEmergencyContacts();
    isAddingContact.value = false;
  } catch (err) {
    console.error(err);
  } finally {
    isSavingContact.value = false;
  }
}

async function removeContact(id: string) {
  try {
    await supabase.from("emergency_contacts").delete().eq("id", id);
    await fetchEmergencyContacts();
  } catch (err) {
    console.error(err);
  } finally {
    contactToDelete.value = null;
  }
}

const deseaFactura = ref(false);

const df = new DateFormatter("es-ES", {
  dateStyle: "long",
});

const value = ref<DateValue>();

const date = data && formatEventDate(data.value?.event_date);

// const eventProps = { event: data.value };
// const status = eventStatus(eventProps);
</script>

<template>
  <RegistrationHeader :slug="data?.slug" />
  <div v-if="isPending" class="container flex flex-col gap-6 py-6">
    <Skeleton class="h-24 w-full rounded-lg" />
    <Skeleton class="h-148 w-full rounded-lg" />
    <Skeleton class="h-52 w-full rounded-lg" />
  </div>
  <main v-if="data">
    <section>
      <div class="container py-6">
        <div
          class="bg-white shadow rounded-lg p-6 w-full flex flex-col sm:flex-row justify-between sm:items-center gap-6"
        >
          <div class="flex gap-4">
            <div
              class="bg-primary size-14 grid place-items-center rounded-lg shadow-inner"
            >
              <img :src="Run" alt="Run" />
            </div>
            <div class="space-y-2">
              <h1 class="font-bold text-lg sm:text-xl lg:text-2xl">
                {{ data.name }}
              </h1>
              <div
                class="flex gap-2 text-[10px] items-center text-muted-foreground"
              >
                <div class="flex gap-1 items-center">
                  <CalendarIcon class="size-4" />
                  <span> {{ date }}</span>
                </div>
                <div class="flex gap-1 items-center text-golden">
                  <MapPinned class="size-4" />
                  <span> {{ data.distance_km }}K </span>
                </div>
                <div class="flex gap-1 items-center">
                  <MapPin class="size-4" />
                  <span>
                    {{ data.location }}
                  </span>
                </div>
              </div>
            </div>
          </div>
          <div>
            <Badge variant="success"> Inscripciones Abiertas</Badge>
          </div>
        </div>
      </div>

      <div class="container flex flex-col lg:flex-row gap-6">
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
                  v-model="formData.full_name"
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
                  v-model="formData.cedula"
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
                  v-model="formData.phone"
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
                  v-model="formData.email"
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
                        value
                          ? df.format(value.toDate(getLocalTimeZone()))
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
                    v-model="value"
                    layout="month-and-year"
                    initial-focus
                    @update:model-value="
                      (v: DateValue | undefined) => (value = v)
                    "
                  />
                </PopoverContent>
              </Popover>
            </div>

            <div class="space-y-2">
              <Label>Sexo</Label>
              <RadioGroup
                v-model="formData.gender"
                default-value="male"
                class="flex h-[48px] gap-4"
              >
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
                    class="flex h-full items-center justify-center gap-2 rounded-lg border-2 border-muted bg-popover p-2 peer-data-[state=checked]:border-primary peer-data-[state=checked]:text-primary [&:has([data-state=checked])]:border-primary"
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
              <Select v-model="formData.nationality">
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
              <Select v-model="formData.city">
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
        <div>
          <div class="flex gap-6">
            <div
              class="bg-white rounded-lg shadow p-6 w-full space-y-5 lg:min-w-sm"
            >
              <!-- Header -->
              <div class="flex items-center justify-between border-b pb-4">
                <div class="flex items-center gap-2">
                  <AlertCircle class="text-destructive size-5" />
                  <h2 class="sm:text-lg lg:text-xl font-bold">Contactos</h2>
                </div>
                <Button
                  v-if="emergencyContacts.length < 3 && !isAddingContact"
                  @click="openAddContact"
                  variant="default"
                  size="sm"
                  class="rounded-full"
                >
                  <Plus class="size-3.5" /> Agregar
                </Button>
              </div>

              <div
                v-if="emergencyContacts.length < 3 && !isAddingContact"
                class="bg-blue-50 text-info border border-info/20 p-4 rounded-xl flex gap-3 text-xs items-start"
              >
                <Info class="size-5 shrink-0 mt-0.5 text-info" />
                <span>
                  Puedes guardar un máximo de
                  <span class="font-semibold">3 contactos de emergencia</span>
                  para este evento.
                </span>
              </div>

              <div class="space-y-3">
                <div
                  v-for="contact in emergencyContacts"
                  :key="contact.id"
                  class="border rounded-xl p-4 bg-white flex items-start justify-between group hover:shadow-sm transition-shadow"
                >
                  <div class="space-y-1.5">
                    <h3 class="font-bold text-base">{{ contact.full_name }}</h3>
                    <div
                      class="text-xs text-muted-foreground flex items-center gap-1.5"
                    >
                      <Phone class="size-3.5" />
                      <span
                        >{{ contact.country_code }} {{ contact.phone }}</span
                      >
                    </div>
                    <div
                      class="text-xs text-muted-foreground flex items-center gap-1.5"
                    >
                      <UsersIcon class="size-3.5" />
                      <span>{{ contact.relationship }}</span>
                    </div>
                  </div>
                  <div class="flex gap-1">
                    <Button
                      @click="openEditContact(contact)"
                      variant="ghost"
                      size="icon"
                      class="text-muted-foreground hover:text-primary h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <Pencil class="size-4" />
                    </Button>
                    <Button
                      @click="contactToDelete = contact.id as string"
                      variant="ghost"
                      size="icon"
                      class="text-muted-foreground hover:text-destructive h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <Trash2 class="size-4" />
                    </Button>
                  </div>
                </div>
              </div>

              <div
                v-if="isAddingContact"
                class="border rounded-xl px-4 py-2 bg-muted/10 space-y-4 relative"
              >
                <div class="flex items-center justify-between mb-1">
                  <h3 class="font-bold text-base">
                    {{
                      editingContactId ? "Editar Contacto" : "Nuevo Contacto"
                    }}
                  </h3>
                  <Button
                    @click="isAddingContact = false"
                    variant="ghost"
                    size="icon"
                    class="h-7 w-7 rounded-full text-muted-foreground"
                  >
                    <X class="size-4" />
                  </Button>
                </div>

                <Input
                  v-model="newContact.full_name as string"
                  placeholder="Nombre completo"
                  class="bg-white h-12"
                />

                <div class="flex gap-2">
                  <Select v-model="newContact.country_code as string">
                    <SelectTrigger class="w-[110px] bg-white h-12">
                      <SelectValue placeholder="+595" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="+595">🇵🇾 +595</SelectItem>
                      <SelectItem value="+54">🇦🇷 +54</SelectItem>
                      <SelectItem value="+55">🇧🇷 +55</SelectItem>
                      <SelectItem value="+56">🇨🇱 +56</SelectItem>
                      <SelectItem value="+598">🇺🇾 +598</SelectItem>
                      <SelectItem value="+1">🇺🇸 +1</SelectItem>
                    </SelectContent>
                  </Select>
                  <Input
                    v-model="newContact.phone as string"
                    placeholder="Teléfono"
                    class="flex-1 bg-white h-12"
                  />
                </div>

                <Select v-model="newContact.relationship as string">
                  <SelectTrigger class="bg-white h-12">
                    <SelectValue placeholder="Parentesco" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem
                      v-for="rel in RELATIONSHIPS"
                      :key="rel.value"
                      :value="rel.value"
                    >
                      {{ rel.label }}
                    </SelectItem>
                  </SelectContent>
                </Select>

                <Button
                  @click="saveContact"
                  :disabled="
                    isSavingContact ||
                    !newContact.full_name ||
                    !newContact.phone ||
                    !newContact.relationship
                  "
                  class="bg-slate-900 w-full hover:bg-slate-800"
                >
                  <Loader class="animate-spin" v-if="isSavingContact" />
                  <span v-else>Guardar</span>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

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
              <Switch v-model="deseaFactura" />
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
                  v-model="formData.ruc"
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
                  v-model="formData.razon_social"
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
    <section>
      <div class="container flex justify-end py-6">
        <Button variant="action" size="action" class="px-8 py-6">
          Siguiente paso <ArrowRight />
        </Button>
      </div>
    </section>
  </main>

  <DeleteContactDialog
    :contact-to-delete="contactToDelete"
    :remove-contact="removeContact"
  />
  <RegistrationFooter />
</template>
