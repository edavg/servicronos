<script setup lang="ts">
import { ref } from "vue";
import { useQuery } from "@pinia/colada";
import { supabase } from "@/lib/supabase";
import { Button } from "@/components/ui/button";
import {
  Users,
  Plus,
  Edit2,
  Loader2,
  ArrowLeft,
  Copy,
  Check,
} from "lucide-vue-next";
import { toast } from "vue-sonner";
import TeamMembersManager from "./TeamMembersManager.vue";
import TeamForm from "./TeamForm.vue";

const {
  data: teams,
  isPending,
  refresh,
} = useQuery({
  async query() {
    const { data, error } = await supabase
      .from("teams")
      .select("*")
      .order("name", { ascending: true });

    if (error) throw new Error(error.message);
    return data;
  },
  key: ["dashboard", "teams"],
});

const selectedTeamId = ref<string | null>(null);
const editingTeamId = ref<string | null>(null);
const isCreating = ref(false);

function viewMembers(teamId: string) {
  selectedTeamId.value = teamId;
}

function closeMembers() {
  selectedTeamId.value = null;
}

function editTeam(teamId: string) {
  editingTeamId.value = teamId;
}

function createTeam() {
  isCreating.value = true;
}

function handleCancel() {
  editingTeamId.value = null;
  isCreating.value = false;
  selectedTeamId.value = null;
}

async function handleSaved() {
  handleCancel();
  refresh();
}

const copiedId = ref<string | null>(null);
async function copyJoinCode(code: string, id: string) {
  await navigator.clipboard.writeText(code);
  copiedId.value = id;
  toast.success("Código copiado al portapapeles");
  setTimeout(() => (copiedId.value = null), 2000);
}
</script>

<template>
  <div v-if="editingTeamId || isCreating">
    <TeamForm
      :team-id="editingTeamId"
      @cancel="handleCancel"
      @saved="handleSaved"
    />
  </div>

  <div v-else-if="selectedTeamId">
    <div class="mb-6 flex items-center gap-4">
      <Button variant="ghost" size="icon" @click="closeMembers">
        <ArrowLeft />
      </Button>
      <div>
        <h2 class="text-2xl font-bold tracking-tight">
          Gestión de Integrantes
        </h2>
        <p
          class="text-xs text-muted-foreground uppercase tracking-widest font-semibold mt-1"
        >
          Equipo: {{ teams?.find((t) => t.id === selectedTeamId)?.name }}
        </p>
      </div>
    </div>
    <TeamMembersManager :team-id="selectedTeamId" />
  </div>

  <div v-else class="@container space-y-6">
    <div class="flex items-center justify-between">
      <div>
        <h2 class="text-2xl font-bold tracking-tight">Equipos (Teams)</h2>
        <p class="text-muted-foreground">
          Administra los equipos y clubes integrados en la plataforma.
        </p>
      </div>
      <Button @click="createTeam" class="gap-2">
        <Plus class="size-4" /> Nuevo Equipo
      </Button>
    </div>

    <div v-if="isPending" class="py-12 text-center text-muted-foreground">
      <Loader2 class="size-8 animate-spin mx-auto mb-2 text-primary" />
      <p>Cargando equipos...</p>
    </div>
    <div
      v-else-if="teams && teams.length === 0"
      class="py-12 text-center border rounded-lg bg-white shadow-sm"
    >
      <Users class="size-12 mx-auto mb-4 text-muted-foreground opacity-20" />
      <p class="text-muted-foreground">No hay equipos registrados todavía.</p>
      <Button variant="link" @click="createTeam" class="mt-2"
        >Crear el primer equipo</Button
      >
    </div>

    <div
      v-else
      class="grid grid-cols-1 @xl:grid-cols-2 @4xl:grid-cols-3 @7xl:grid-cols-4 gap-6"
    >
      <div
        v-for="team in teams"
        :key="team.id"
        class="border rounded-lg bg-white overflow-hidden shadow-sm flex flex-col relative"
        :class="{ 'opacity-70': !team.is_active }"
      >
        <!-- Color Accent Bar -->
        <div
          v-if="team.primary_color"
          class="absolute top-0 left-0 right-0 h-1 z-20"
          :style="{ backgroundColor: team.primary_color }"
        ></div>

        <!-- Visual Header -->
        <div
          class="relative aspect-video w-full bg-slate-50 flex items-center justify-center overflow-hidden border-b"
        >
          <img
            v-if="team.logo_url"
            :src="team.logo_url"
            class="object-contain w-full h-full relative z-10"
          />
          <div
            v-else
            class="relative z-10 flex flex-col items-center gap-2 text-muted-foreground/30"
          >
            <Users class="size-12" />
          </div>

          <!-- Status Badge -->
          <div
            v-if="!team.is_active"
            class="absolute top-3 right-3 bg-red-500 text-white text-[10px] px-2 py-0.5 rounded-full font-black uppercase shadow-sm z-20"
          >
            Inactivo
          </div>
        </div>

        <!-- Content Body -->
        <div class="p-5 flex-1 flex flex-col">
          <div class="mb-3">
            <h3 class="font-bold text-lg leading-tight line-clamp-1">
              {{ team.name }}
            </h3>
            <p
              class="text-[10px] text-muted-foreground font-bold uppercase tracking-widest mt-0.5"
            >
              {{ team.slug }}
            </p>
          </div>

          <p
            v-if="team.description"
            class="text-xs text-muted-foreground line-clamp-2 mb-4 leading-relaxed h-8"
          >
            {{ team.description }}
          </p>

          <div v-if="team.join_code" class="mb-4">
            <div
              class="flex items-center justify-between bg-slate-50 border rounded-lg p-2 group/code"
            >
              <span
                class="text-[10px] font-mono font-bold text-slate-500 tracking-widest"
                >{{ team.join_code }}</span
              >
              <button
                @click="copyJoinCode(team.join_code, team.id)"
                class="text-slate-400 hover:text-primary transition-colors"
                title="Copiar código"
              >
                <Check
                  v-if="copiedId === team.id"
                  class="size-3 text-emerald-500"
                />
                <Copy v-else class="size-3" />
              </button>
            </div>
          </div>

          <div
            class="mt-auto flex items-center justify-between gap-2 pt-4 border-t"
          >
            <Button
              variant="outline"
              size="sm"
              @click="editTeam(team.id)"
              class="h-8 px-3 text-xs"
            >
              <Edit2 class="size-3.5 mr-1.5" /> Editar Info
            </Button>
            <Button
              variant="default"
              size="sm"
              @click="viewMembers(team.id)"
              class="h-8 px-3 text-xs"
            >
              Integrantes <Users class="size-3.5 ml-1.5" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
