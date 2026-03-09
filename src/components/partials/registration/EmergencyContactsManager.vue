<script setup lang="ts">
import { ref, onMounted } from "vue";
import {
  AlertCircle,
  Info,
  Plus,
  Phone,
  Users as UsersIcon,
  Pencil,
  Trash2,
  X,
  Loader,
} from "lucide-vue-next";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { supabase } from "@/lib/supabase";
import { useAuthStore } from "@/stores/auth";
import { RELATIONSHIPS } from "@/lib/constants";
import type { EmergencyContact } from "@/types/extract";
import DeleteContactDialog from "./DeleteContactDialog.vue";

const authStore = useAuthStore();
const emergencyContacts = ref<EmergencyContact[]>([]);
const isAddingContact = ref(false);
const isSavingContact = ref(false);
const editingContactId = ref<string | null>(null);
const contactToDelete = ref<string | null>(null);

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

onMounted(() => {
  fetchEmergencyContacts();
});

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
</script>

<template>
  <div class="flex gap-6">
    <div class="bg-white rounded-lg shadow p-6 w-full space-y-5 lg:min-w-sm">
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
              <span>{{ contact.country_code }} {{ contact.phone }}</span>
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
            {{ editingContactId ? "Editar Contacto" : "Nuevo Contacto" }}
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

  <DeleteContactDialog
    :contact-to-delete="contactToDelete"
    :remove-contact="removeContact"
  />
</template>
