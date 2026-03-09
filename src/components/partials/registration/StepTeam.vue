<script setup lang="ts">
import { ref } from "vue";
import { useAuthStore } from "@/stores/auth";
import { useQuery } from "@pinia/colada";
import { supabase } from "@/lib/supabase";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Users,
  Footprints,
  LogOut,
  CheckCircle2,
  Crown,
  KeyRound,
} from "lucide-vue-next";
import { toast } from "vue-sonner";

interface TeamRecord {
  id: string;
  role: string;
  joined_at: string;
  team_id: string;
  teams: {
    id: string;
    name: string;
    logo_url: string | null;
    primary_color: string | null;
    join_code: string | null;
  };
}

const props = defineProps<{
  modelValue: string | null;
}>();

const emit = defineEmits<{
  (e: "update:modelValue", value: string | null): void;
}>();

const authStore = useAuthStore();

// Fetch user's teams
const {
  data: myTeams,
  isPending,
  refresh,
  refetch,
} = useQuery({
  key: ["user-teams", authStore.user?.id as string],
  async query() {
    if (!authStore.user) return [] as TeamRecord[];
    const { data, error } = await supabase
      .from("team_members")
      .select(
        `
        id,
        role,
        joined_at,
        team_id,
        teams (*)
      `,
      )
      .eq("user_id", authStore.user.id);

    if (error) throw error;
    return data as any as TeamRecord[];
  },
});

const joinCode = ref("");
const isSearching = ref(false);

const dateFormatter = new Intl.DateTimeFormat("es-ES", {
  day: "2-digit",
  month: "2-digit",
  year: "numeric",
});

function formatDate(dateString: string) {
  return dateFormatter.format(new Date(dateString));
}

async function searchAndJoinTeam() {
  if (!joinCode.value.trim()) return;
  isSearching.value = true;
  try {
    const { data: team, error: teamError } = await supabase
      .from("teams")
      .select("*")
      .eq("join_code", joinCode.value.trim().toUpperCase())
      .single();

    if (teamError || !team) {
      toast.error("Código inválido o equipo no encontrado");
      return;
    }

    const isMember = myTeams.value?.some((tm) => tm.team_id === team.id);
    if (isMember) {
      toast.info("Ya eres miembro de este equipo");
      emit("update:modelValue", team.id);
      return;
    }

    const { error: joinError } = await supabase.from("team_members").insert({
      team_id: team.id,
      user_id: authStore.user?.id,
      role: "member",
    } as any);

    if (joinError) throw joinError;

    toast.success(`Te has unido a ${team.name}`);
    await refetch();
    emit("update:modelValue", team.id);
    joinCode.value = "";
  } catch (err) {
    console.error(err);
    toast.error("Error al unirse al equipo");
  } finally {
    isSearching.value = false;
  }
}

async function leaveTeam(teamId: string) {
  try {
    const { error } = await supabase
      .from("team_members")
      .delete()
      .eq("team_id", teamId)
      .eq("user_id", authStore.user?.id as string);

    if (error) throw error;

    if (props.modelValue === teamId) {
      emit("update:modelValue", null);
    }
    await refresh();
    toast.success("Has salido del equipo");
  } catch (err) {
    toast.error("Error al salir del equipo");
  }
}
</script>

<template>
  <div class="container py-8 space-y-12">
    <!-- Header/Registration Group (Omitted as per current state of request but keeping for context if needed later) -->

    <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
      <!-- Correr Independiente -->
      <button
        @click="emit('update:modelValue', null)"
        class="relative border-2 border-dashed rounded-2xl p-8 flex flex-col items-center justify-center gap-4 transition-all cursor-pointer"
        :class="
          !modelValue
            ? 'border-primary/60'
            : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50'
        "
      >
        <div
          class="size-16 rounded-full bg-slate-100 flex items-center justify-center text-slate-400"
          :class="{ 'bg-primary/20 text-primary': !modelValue }"
        >
          <Footprints class="size-8" />
        </div>
        <div class="text-center space-y-2">
          <h3 class="text-xl font-bold">Correr Independiente</h3>
          <p class="text-muted-foreground text-sm">Sin equipo asignado</p>
        </div>
        <Badge
          v-if="!modelValue"
          class="absolute top-4 right-4 bg-primary text-white font-black"
        >
          SELECCIONADO
        </Badge>
      </button>

      <!-- Unirse a un Equipo -->
      <div class="border rounded-2xl p-8 bg-white shadow-sm space-y-6">
        <div class="flex items-center gap-3">
          <div class="p-2 rounded-lg text-secondary">
            <KeyRound class="size-6" />
          </div>
          <h3 class="text-xl font-bold">Unirse a un equipo</h3>
        </div>

        <div class="flex gap-2">
          <Input
            v-model="joinCode"
            placeholder="Ingresa el código del equipo"
            class="font-mono placeholder:font-normal uppercase placeholder:lowercase not-placeholder-shown:tracking-widest h-12"
            @keyup.enter="searchAndJoinTeam"
          />
          <Button
            @click="searchAndJoinTeam"
            :disabled="isSearching"
            variant="default"
            class="h-12 px-8 uppercase font-bold bg-slate-900 hover:bg-slate-800"
          >
            <span>Buscar</span>
          </Button>
        </div>
        <p class="text-xs text-muted-foreground">
          * Pide el código a tu capitán de equipo
        </p>
      </div>
    </div>

    <!-- MIS EQUIPOS -->
    <div class="space-y-6">
      <div class="flex items-center gap-3">
        <div class="w-1.5 h-6 bg-secondary rounded-full"></div>
        <h2 class="text-2xl font-bold uppercase tracking-tight">Mis Equipos</h2>
      </div>

      <div
        v-if="isPending"
        class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        <div
          v-for="i in 3"
          :key="i"
          class="h-64 bg-slate-100 animate-pulse rounded-2xl"
        ></div>
      </div>

      <div
        v-else-if="myTeams && (myTeams as TeamRecord[]).length > 0"
        class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        <div
          v-for="tm in myTeams as TeamRecord[]"
          :key="tm.team_id"
          class="group relative border rounded-2xl overflow-hidden bg-white shadow-sm transition-all cursor-pointer"
          :style="{
            borderColor:
              modelValue === tm.team_id ? tm.teams.primary_color || '' : '',
            boxShadow:
              modelValue === tm.team_id
                ? `0 0 0 4px ${tm.teams.primary_color || 'var(--primary)'}1a`
                : '',
          }"
          @click="emit('update:modelValue', tm.team_id)"
        >
          <!-- Header Visual -->
          <div
            class="h-32 relative flex items-center justify-center"
            :style="{
              backgroundColor: tm.teams.primary_color || 'var(--primary)',
            }"
          >
            <!-- Badge overlay -->
            <div class="absolute top-3 right-3 flex gap-2">
              <Badge
                v-if="tm.role === 'admin' || tm.role === 'captain'"
                class="bg-white/20 text-white border-white/30 backdrop-blur-md text-[10px] uppercase font-black"
              >
                <Crown class="size-3 mr-1" /> Capitán
              </Badge>
              <Badge
                v-if="modelValue === tm.team_id"
                class="bg-secondary text-white border-secondary-foreground/20 text-[10px] uppercase font-black"
              >
                <CheckCircle2 class="size-3 mr-1" /> Seleccionado
              </Badge>
            </div>

            <div
              class="size-20 bg-white rounded-full p-4 shadow-xl translate-y-8 flex items-center justify-center"
            >
              <img
                v-if="tm.teams.logo_url"
                :src="tm.teams.logo_url"
                class="object-contain w-full h-full"
              />
              <span v-else class="text-xl font-black text-slate-300">
                {{ tm.teams.name.substring(0, 2).toUpperCase() }}
              </span>
            </div>
          </div>

          <div class="pt-12 p-6 text-center space-y-4">
            <div>
              <h3 class="font-black text-xl leading-tight">
                {{ tm.teams.name }}
              </h3>
              <p class="text-muted-foreground text-xs mt-1">
                {{ tm.role === "admin" ? "Creado" : "Unido" }}:
                {{ formatDate(tm.joined_at) }}
              </p>
            </div>

            <Button
              @click.stop="leaveTeam(tm.team_id)"
              variant="outline"
              size="sm"
              class="w-full text-red-500 hover:text-red-600 hover:bg-red-50 border-red-200"
            >
              <LogOut class="size-4 mr-2" /> Salir del equipo
            </Button>
          </div>
        </div>
      </div>

      <div
        v-else
        class="py-12 text-center border-2 border-dashed rounded-2xl bg-slate-50"
      >
        <Users class="size-12 text-slate-300 mx-auto mb-4" />
        <p class="text-muted-foreground">
          Todavía no perteneces a ningún equipo.
        </p>
        <p class="text-xs text-muted-foreground mt-2">
          Usa un código de acceso para unirte a uno.
        </p>
      </div>
    </div>
  </div>
</template>
