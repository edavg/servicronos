<script setup lang="ts">
import { ref } from "vue";
import { Button } from "@/components/ui/button";
import { Plus, Edit2, Users } from "lucide-vue-next";
import UserForm from "./UserForm.vue";
import { USER_ROLES } from "@/constants/roles";
import { useQuery } from "@pinia/colada";
import { supabase } from "@/lib/supabase";

const {
  data: users,
  isPending,
  refresh,
} = useQuery({
  async query() {
    const { data, error } = await supabase
      .from("profiles")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) throw new Error(error.message);
    return data;
  },
  key: ["dashboard", "user"],
});

const editingUserId = ref<string | null>(null);
const isCreating = ref(false);

function editUser(id: string) {
  editingUserId.value = id;
}

function createUser() {
  isCreating.value = true;
}

function handleCancel() {
  editingUserId.value = null;
  isCreating.value = false;
}

async function handleSaved() {
  handleCancel();
  refresh();
}
</script>

<template>
  <div v-if="editingUserId || isCreating">
    <UserForm
      :user-id="editingUserId"
      @cancel="handleCancel"
      @saved="handleSaved"
    />
  </div>
  <div v-else class="space-y-6">
    <div class="flex items-center justify-between">
      <div>
        <h2 class="text-2xl font-bold tracking-tight">Usuarios</h2>
        <p class="text-muted-foreground">
          Administra los usuarios del sistema (Atletas, Organizadores,
          Administradores).
        </p>
      </div>
      <Button @click="createUser" class="gap-2">
        <Plus class="size-4" /> Nuevo Usuario
      </Button>
    </div>

    <div v-if="isPending" class="py-12 text-center text-muted-foreground">
      Cargando usuarios...
    </div>
    <div
      v-else-if="users && users.length === 0"
      class="py-12 text-center border rounded-lg bg-white"
    >
      <p class="text-muted-foreground">No hay usuarios registrados.</p>
    </div>
    <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div
        v-for="user in users"
        :key="user.id"
        class="border rounded-lg bg-white overflow-hidden shadow-sm flex flex-col p-4"
      >
        <div class="flex items-center gap-4 mb-4">
          <img
            v-if="user.avatar_url"
            :src="user.avatar_url"
            class="w-12 h-12 rounded-full object-cover bg-muted shrink-0"
          />
          <div
            v-else
            class="w-12 h-12 rounded-full bg-muted flex items-center justify-center text-lg font-bold shrink-0"
          >
            <Users class="size-6 text-muted-foreground" />
          </div>
          <div class="flex-1 min-w-0">
            <h3 class="font-semibold text-lg leading-tight truncate">
              {{ user.full_name || "Sin nombre" }}
            </h3>
            <span
              class="inline-block text-[10px] uppercase font-bold tracking-wider rounded"
              :class="{
                'text-blue-600': user.role === USER_ROLES.RUNNER,
                'text-primary': user.role === USER_ROLES.ADMIN,
                'text-indigo-600': user.role === USER_ROLES.ORGANIZER,
              }"
            >
              {{ user.role || USER_ROLES.RUNNER }}
            </span>
          </div>
        </div>

        <div class="text-sm space-y-1 mb-4 flex-1">
          <p class="text-muted-foreground">
            <span class="font-medium text-foreground">Cédula:</span>
            {{ user.cedula || "-" }}
          </p>
          <p class="text-muted-foreground">
            <span class="font-medium text-foreground">Ciudad:</span>
            {{ user.city || "-" }}
          </p>
          <p class="text-muted-foreground">
            <span class="font-medium text-foreground">Teléfono:</span>
            {{ user.phone || "-" }}
          </p>
          <p class="text-muted-foreground text-xs mt-2">
            ID: {{ user.id.slice(0, 8) }}...
          </p>
        </div>

        <div class="mt-auto flex justify-end gap-2 pt-4 border-t">
          <Button variant="outline" size="sm" @click="editUser(user.id)">
            <Edit2 class="size-4 mr-2" /> Editar
          </Button>
        </div>
      </div>
    </div>
  </div>
</template>
