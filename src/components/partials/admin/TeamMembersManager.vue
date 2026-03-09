<script setup lang="ts">
import { ref, computed } from "vue";
import { useQuery, useMutation } from "@pinia/colada";
import { supabase } from "@/lib/supabase";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Search, UserMinus, Loader2 } from "lucide-vue-next";
import { Badge } from "@/components/ui/badge";

const props = defineProps<{
  teamId: string;
}>();

const {
  data: members,
  isPending,
  refresh,
} = useQuery({
  async query() {
    const { data, error } = await supabase
      .from("team_members")
      .select(
        `
        id,
        role,
        joined_at,
        profiles (*)
      `,
      )
      .eq("team_id", props.teamId);
    if (error) throw error;
    return data;
  },
  key: ["admin", "team-members", props.teamId],
});

const searchQuery = ref("");
const searchResults = ref<any[]>([]);
const isSearching = ref(false);

async function searchUsers() {
  if (!searchQuery.value.trim()) {
    searchResults.value = [];
    return;
  }
  isSearching.value = true;
  const { data, error } = await supabase
    .from("profiles")
    .select("*")
    .or(
      `full_name.ilike.%${searchQuery.value}%,cedula.ilike.%${searchQuery.value}%`,
    )
    .limit(5);

  if (!error) {
    searchResults.value = data || [];
  }
  isSearching.value = false;
}

const { mutate: addMember, status: addStatus } = useMutation({
  mutation: async (userId: string) => {
    const { error } = await supabase.from("team_members").insert({
      team_id: props.teamId,
      user_id: userId,
      role: "member",
    });
    if (error) throw error;
  },
  onSettled: () => {
    refresh();
    searchQuery.value = "";
    searchResults.value = [];
  },
});

const isAdding = computed(() => addStatus.value === "pending");

const { mutate: removeMember } = useMutation({
  mutation: async (memberId: string) => {
    const { error } = await supabase
      .from("team_members")
      .delete()
      .eq("id", memberId);
    if (error) throw error;
  },
  onSettled: () => refresh(),
});
</script>

<template>
  <div class="space-y-6">
    <div class="bg-white border rounded-lg p-6 shadow-sm">
      <h3 class="font-bold mb-4 text-lg">Agregar Miembro</h3>
      <div class="flex gap-2">
        <div class="relative flex-1">
          <Search
            class="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground"
          />
          <Input
            v-model="searchQuery"
            placeholder="Buscar atleta por nombre o cédula..."
            class="pl-9"
            @keyup.enter="searchUsers"
          />
        </div>
        <Button @click="searchUsers" :disabled="isSearching" variant="default">
          <Loader2 v-if="isSearching" class="size-4 animate-spin mr-2" />
          {{ isSearching ? "Buscando..." : "Buscar" }}
        </Button>
      </div>

      <div
        v-if="searchResults.length > 0"
        class="mt-4 border rounded-lg divide-y bg-slate-50 overflow-hidden"
      >
        <div
          v-for="user in searchResults"
          :key="user.id"
          class="p-3 flex items-center justify-between hover:bg-slate-100 transition-colors"
        >
          <div class="flex items-center gap-3">
            <div
              class="size-10 rounded-full bg-primary/10 flex items-center justify-center font-bold text-sm text-primary"
            >
              {{ user.full_name?.charAt(0).toUpperCase() }}
            </div>
            <div>
              <p class="font-semibold text-sm">{{ user.full_name }}</p>
              <p class="text-xs text-muted-foreground">
                Cédula: {{ user.cedula || "N/A" }}
              </p>
            </div>
          </div>
          <Button size="sm" @click="addMember(user.id)" :disabled="isAdding">
            <Plus class="size-3 mr-1" />
            {{ isAdding ? "Agregando..." : "Agregar" }}
          </Button>
        </div>
      </div>
    </div>

    <div class="bg-white border rounded-lg overflow-hidden shadow-sm">
      <div v-if="isPending" class="p-12 text-center text-muted-foreground">
        <Loader2 class="size-8 animate-spin mx-auto mb-2" />
        <p>Cargando miembros...</p>
      </div>
      <div
        v-else-if="members && members.length === 0"
        class="p-12 text-center text-muted-foreground"
      >
        <p>No hay miembros en este equipo todavía.</p>
      </div>
      <div v-else class="overflow-x-auto">
        <table class="w-full text-left">
          <thead class="bg-slate-50 border-b">
            <tr>
              <th class="p-4 font-semibold text-sm">Usuario</th>
              <th class="p-4 font-semibold text-sm">Rol</th>
              <th class="p-4 font-semibold text-sm">Ingreso</th>
              <th class="p-4 text-right font-semibold text-sm">Acciones</th>
            </tr>
          </thead>
          <tbody class="divide-y">
            <tr
              v-for="member in members"
              :key="member.id"
              class="hover:bg-slate-50 transition-colors"
            >
              <td class="p-4">
                <div class="flex items-center gap-3">
                  <img
                    v-if="member.profiles?.avatar_url"
                    :src="member.profiles.avatar_url"
                    class="size-10 rounded-full object-cover border"
                  />
                  <div
                    v-else
                    class="size-10 rounded-full bg-muted flex items-center justify-center font-bold text-sm uppercase text-muted-foreground border"
                  >
                    {{ member.profiles?.full_name?.charAt(0) || "?" }}
                  </div>
                  <div>
                    <p class="font-bold text-sm">
                      {{ member.profiles?.full_name }}
                    </p>
                    <p class="text-xs text-muted-foreground">
                      {{ member.profiles?.cedula || "Sin cédula" }}
                    </p>
                  </div>
                </div>
              </td>
              <td class="p-4">
                <Badge
                  variant="secondary"
                  class="uppercase text-[9px] px-2 py-0.5"
                  >{{ member.role }}</Badge
                >
              </td>
              <td class="p-4 text-xs text-muted-foreground">
                {{
                  member.joined_at
                    ? new Date(member.joined_at).toLocaleDateString()
                    : "-"
                }}
              </td>
              <td class="p-4 text-right">
                <Button
                  variant="ghost"
                  size="sm"
                  class="text-destructive hover:text-destructive hover:bg-destructive/10"
                  @click="removeMember(member.id)"
                >
                  <UserMinus class="size-4" />
                </Button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>
