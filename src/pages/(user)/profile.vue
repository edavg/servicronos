<route lang="yaml">
meta:
  requiresAuth: true
</route>

<script setup lang="ts">
import { ref, computed } from "vue";
import { useAuthStore } from "@/stores/auth";
import { supabase } from "@/lib/supabase";
import { useQuery } from "@pinia/colada";
import Header from "@/components/partials/layout/header.vue";
import Footer from "@/components/partials/layout/footer.vue";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationFirst,
  PaginationLast,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  MapPin,
  Calendar,
  Clock,
  Eye,
  ChevronRight,
  Plus,
  Trophy,
  Filter,
  Footprints,
  QrCode,
} from "lucide-vue-next";
import { RouterLink } from "vue-router";

interface ProfileStats {
  total_races: number | null;
  total_km: number | null;
  total_podios: number | null;
  city: string | null;
  country: string | null;
  avatar_url: string | null;
  full_name: string | null;
}

interface UpcomingRace {
  id: string;
  category_name: string | null;
  event: {
    id: string;
    name: string;
    event_date: string;
    start_time: string;
    thumbnail_url: string | null;
    race_type: string | null;
    distance_km: number;
    city: string;
  };
}

interface RaceRecord {
  id: string;
  created_at: string;
  finish_time: string;
  pace: string | null;
  position_general: number | null;
  position_category: number | null;
  event: {
    name: string;
    thumbnail_url: string | null;
    distance_km: number;
    city: string;
  } | null;
}

const authStore = useAuthStore();
const currentPage = ref(1);
const pageSize = 5;

// Queries
const { data: stats } = useQuery({
  key: ["profile-stats", authStore.user?.id as string],
  async query() {
    if (!authStore.user) return null;
    const { data, error } = await supabase
      .from("profiles")
      .select(
        "total_races, total_km, total_podios, city, country, avatar_url, full_name",
      )
      .eq("id", authStore.user.id)
      .single();
    if (error) throw error;
    return data as ProfileStats;
  },
});

const { data: upcomingRaces } = useQuery({
  key: ["upcoming-registrations", authStore.user?.id as string],
  async query() {
    if (!authStore.user) return [] as UpcomingRace[];
    const now = new Date().toISOString();
    const { data, error } = await supabase
      .from("registrations")
      .select("*, event:events!inner(*)")
      .eq("user_id", authStore.user.id)
      .gte("event.event_date", now)
      .order("created_at", { ascending: true });

    if (error) throw error;
    return data as any as UpcomingRace[];
  },
});

const { data: historyData, isPending: isHistoryPending } = useQuery({
  key: ["race-history", authStore.user?.id as string, currentPage],
  async query() {
    if (!authStore.user) return { data: [] as RaceRecord[], count: 0 };
    const { data, error, count } = await supabase
      .from("rankings")
      .select("*, event:events(*)", { count: "exact" })
      .eq("user_id", authStore.user.id)
      .order("created_at", { ascending: false })
      .range(
        (currentPage.value - 1) * pageSize,
        currentPage.value * pageSize - 1,
      );

    if (error) throw error;
    return { data: data as any as RaceRecord[], count: count || 0 };
  },
});

const dateFormatter = new Intl.DateTimeFormat("es-ES", {
  day: "2-digit",
  month: "short",
  year: "2-digit",
});

function formatDate(dateString: string) {
  if (!dateString) return "-";
  return dateFormatter.format(new Date(dateString));
}

const timeFormatter = new Intl.DateTimeFormat("es-ES", {
  hour: "2-digit",
  minute: "2-digit",
  hour12: true,
});

function formatTime(timeString: string) {
  if (!timeString) return "-";
  const parts = timeString.split(":");
  const d = new Date();
  d.setHours(parseInt(parts[0] || "0"), parseInt(parts[1] || "0"));
  return timeFormatter.format(d).toUpperCase();
}

function getInitial(name: string) {
  return name ? name.charAt(0).toUpperCase() : "?";
}

const totalPages = computed(() => {
  const total = (historyData.value as any)?.count || 0;
  return Math.ceil(total / pageSize);
});
</script>

<template>
  <div class="min-h-screen bg-[#F8F9FA] flex flex-col font-lexend">
    <Header />

    <main class="flex-1 py-8">
      <div class="container space-y-8">
        <!-- Hero Section -->
        <section
          v-if="stats"
          class="bg-white rounded-2xl border shadow-sm p-8 flex flex-col md:flex-row items-center gap-8 relative overflow-hidden"
        >
          <div class="size-32 relative shrink-0 group">
            <div
              v-if="(stats as ProfileStats).avatar_url"
              class="size-full rounded-full overflow-hidden border-4 border-slate-50 shadow-md"
            >
              <img
                :src="(stats as ProfileStats).avatar_url!"
                class="size-full object-cover"
              />
            </div>
            <div
              v-else
              class="size-full rounded-full bg-primary flex items-center justify-center text-white text-5xl font-bold border-4 border-slate-50 shadow-md"
            >
              {{
                getInitial(
                  (stats as ProfileStats).full_name ||
                    authStore.user?.email ||
                    "",
                )
              }}
            </div>
            <button
              class="absolute bottom-0 right-0 bg-secondary text-white p-1.5 rounded-full border-2 border-white shadow-sm"
            >
              <Plus class="size-4" />
            </button>
          </div>

          <div class="flex-1 text-center md:text-left space-y-2">
            <h1
              class="text-3xl font-bold tracking-tight text-slate-800 font-montserrat uppercase"
            >
              {{ (stats as ProfileStats).full_name || "Nuevo Atleta" }}
            </h1>
            <p class="text-muted-foreground font-medium">Triatleta Amateur</p>
            <div
              class="flex items-center justify-center md:justify-start gap-1.5 text-slate-400 text-sm"
            >
              <MapPin class="size-4 text-primary" />
              <span
                >{{ (stats as ProfileStats).city || "Ciudad" }},
                {{ (stats as ProfileStats).country || "Paraguay" }}</span
              >
            </div>
          </div>

          <!-- Stats -->
          <div
            class="grid grid-cols-3 gap-8 px-8 py-4 bg-slate-100/50 rounded-2xl"
          >
            <div class="text-center">
              <div class="text-2xl font-bold text-primary font-montserrat">
                {{ (stats as ProfileStats).total_races || 0 }}
              </div>
              <div
                class="text-[10px] font-bold text-slate-400 uppercase tracking-widest"
              >
                Carreras
              </div>
            </div>
            <div class="text-center border-x px-8 border-slate-200">
              <div class="text-2xl font-bold text-primary font-montserrat">
                {{ (stats as ProfileStats).total_km || 0 }}
              </div>
              <div
                class="text-[10px] font-bold text-slate-400 uppercase tracking-widest whitespace-nowrap"
              >
                KM Totales
              </div>
            </div>
            <div class="text-center">
              <div class="text-2xl font-bold text-primary font-montserrat">
                {{ (stats as ProfileStats).total_podios || 0 }}
              </div>
              <div
                class="text-[10px] font-bold text-slate-400 uppercase tracking-widest"
              >
                Podios
              </div>
            </div>
          </div>
        </section>

        <!-- Tabs -->
        <Tabs default-value="carreras" class="w-full">
          <TabsList
            class="bg-transparent border-b rounded-none w-full justify-start h-auto p-0 gap-8"
          >
            <TabsTrigger
              value="carreras"
              class="rounded-none border-transparent data-[state=active]:text-primary bg-transparent py-4 px-0 font-bold uppercase tracking-widest text-xs"
            >
              Mis Carreras
            </TabsTrigger>
            <TabsTrigger
              value="logros"
              class="rounded-none border-transparent data-[state=active]:text-primary bg-transparent py-4 px-0 font-bold uppercase tracking-widest text-xs"
            >
              Logros
            </TabsTrigger>
            <TabsTrigger
              value="estadisticas"
              class="rounded-none border-transparent data-[state=active]:text-primary bg-transparent py-4 px-0 font-bold uppercase tracking-widest text-xs"
            >
              Estadísticas
            </TabsTrigger>
            <TabsTrigger
              value="ajustes"
              class="rounded-none border-transparent data-[state=active]:text-primary bg-transparent py-4 px-0 font-bold uppercase tracking-widest text-xs"
            >
              Ajustes
            </TabsTrigger>
          </TabsList>

          <TabsContent value="carreras" class="pt-8 transition-all">
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <!-- Carreras Próximas (Left Col) -->
              <div class="lg:col-span-4 space-y-6">
                <div class="flex items-center justify-between">
                  <h2
                    class="text-xl font-bold uppercase tracking-tight text-slate-800 font-montserrat"
                  >
                    Carreras Próximas
                  </h2>
                </div>

                <div class="space-y-4">
                  <template
                    v-if="
                      (upcomingRaces as UpcomingRace[]) &&
                      (upcomingRaces as UpcomingRace[]).length > 0
                    "
                  >
                    <div
                      v-for="(reg, index) in upcomingRaces as UpcomingRace[]"
                      :key="reg.id"
                    >
                      <div
                        v-if="index === 0"
                        class="bg-white rounded-2xl border shadow overflow-hidden mb-6"
                      >
                        <div
                          class="aspect-video relative overflow-hidden bg-slate-100"
                        >
                          <img
                            v-if="reg.event.thumbnail_url"
                            :src="reg.event.thumbnail_url"
                            class="size-full object-cover transition-transform duration-500 group-hover:scale-110"
                          />
                          <div
                            v-else
                            class="size-full flex items-center justify-center text-slate-300"
                          >
                            <Calendar class="size-12" />
                          </div>
                          <div
                            class="absolute top-4 right-4 bg-white/95 backdrop-blur px-3 py-1 rounded-full text-[10px] font-bold uppercase text-primary shadow border border-primary/10"
                          >
                            En
                            {{
                              Math.ceil(
                                (new Date(reg.event.event_date).getTime() -
                                  Date.now()) /
                                  (1000 * 60 * 60 * 24),
                              )
                            }}
                            días
                          </div>
                        </div>
                        <div class="p-5 space-y-4">
                          <div class="space-y-1 relative">
                            <span
                              class="text-[10px] font-bold uppercase tracking-widest text-secondary"
                              >{{ reg.event.race_type || "Carrera" }}</span
                            >
                            <h3
                              class="font-bold text-xl leading-tight font-montserrat"
                            >
                              {{ reg.event.name }}
                            </h3>
                            <QrCode
                              class="absolute top-0 right-0 size-6 text-slate-400/50"
                            />
                          </div>

                          <div class="flex items-center gap-6">
                            <div class="flex items-center gap-2 text-slate-500">
                              <Calendar class="size-4 text-primary" />
                              <span class="text-xs font-bold">{{
                                formatDate(reg.event.event_date)
                              }}</span>
                            </div>
                            <div class="flex items-center gap-2 text-slate-500">
                              <Clock class="size-4 text-primary" />
                              <span class="text-xs font-bold">{{
                                formatTime(reg.event.start_time)
                              }}</span>
                            </div>
                          </div>

                          <div
                            class="pt-4 border-t border-slate-100 flex items-center justify-between"
                          >
                            <div class="space-y-0.5">
                              <span
                                class="text-[9px] uppercase font-bold text-slate-400 tracking-tighter"
                                >Categoría</span
                              >
                              <div class="text-xs font-bold">
                                {{ reg.category_name || "General" }}
                              </div>
                            </div>
                            <RouterLink
                              :to="`/registration/ticket/${reg.id}`"
                              class="text-primary text-xs font-bold uppercase tracking-widest flex items-center gap-1.5 hover:gap-2 transition-all"
                            >
                              Ver Ticket <ChevronRight class="size-3.5" />
                            </RouterLink>
                          </div>
                        </div>
                      </div>

                      <!-- Secondary Items -->
                      <div
                        v-else
                        class="bg-white border rounded-2xl p-4 flex items-center gap-4 hover:bg-slate-50 transition-colors cursor-pointer group mb-3 shadow-sm"
                      >
                        <div
                          class="size-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors shrink-0"
                        >
                          <Footprints
                            v-if="
                              reg.event.race_type
                                ?.toLowerCase()
                                .includes('running')
                            "
                            class="size-6"
                          />
                          <Trophy v-else class="size-6" />
                        </div>
                        <div class="flex-1 min-w-0">
                          <h4
                            class="font-bold text-sm line-clamp-1 font-montserrat uppercase"
                          >
                            {{ reg.event.name }}
                          </h4>
                          <p class="text-[10px] font-medium text-slate-400">
                            {{ formatDate(reg.event.event_date) }} •
                            {{ formatTime(reg.event.start_time) }}
                          </p>
                        </div>
                        <ChevronRight
                          class="size-4 text-slate-300 group-hover:text-primary shrink-0"
                        />
                      </div>
                    </div>
                  </template>

                  <div
                    v-else
                    class="bg-white rounded-2xl border border-dashed border-slate-200 p-12 text-center space-y-3"
                  >
                    <Calendar class="size-12 text-slate-200 mx-auto" />
                    <p class="text-slate-400 text-sm font-medium">
                      No tienes carreras próximas
                    </p>
                  </div>

                  <RouterLink to="/eventos" class="block pt-2">
                    <Button
                      variant="outline"
                      class="w-full h-14 border-2 border-dashed rounded-2xl border-slate-200 text-slate-400 hover:text-primary hover:border-primary hover:bg-primary/5 transition-all gap-2 group"
                    >
                      <Plus
                        class="size-5 group-hover:scale-125 transition-transform"
                      />
                      Buscar nuevas carreras
                    </Button>
                  </RouterLink>
                </div>
              </div>

              <!-- Historial (Right Col) -->
              <div
                class="bg-white lg:col-span-8 space-y-6 border shadow rounded-lg overflow-hidden"
              >
                <div
                  class="flex bg-white flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <h2
                    class="text-xl font-bold uppercase tracking-tight p-4 font-montserrat"
                  >
                    Historial de Carreras
                  </h2>

                  <div class="flex items-center gap-2">
                    <div
                      class="flex items-center px-4 py-2 border rounded-xl text-xs font-bold gap-2 cursor-pointer hover:bg-slate-50 shadow-sm transition-colors"
                    >
                      2024
                      <ChevronRight class="size-4 rotate-90 text-primary" />
                    </div>
                    <div
                      class="size-10 border rounded-xl flex items-center justify-center text-slate-400 hover:text-primary cursor-pointer shadow-sm transition-colors"
                    >
                      <Filter class="size-4" />
                    </div>
                  </div>
                </div>

                <div class="overflow-hidden min-h-[500px] flex flex-col">
                  <div class="overflow-x-auto flex-1">
                    <table class="w-full text-left border-collapse">
                      <thead>
                        <tr class="border-b bg-slate-50/50">
                          <th
                            class="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-slate-400"
                          >
                            Evento
                          </th>
                          <th
                            class="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-slate-400"
                          >
                            Fecha
                          </th>
                          <th
                            class="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-slate-400"
                          >
                            Tiempo
                          </th>
                          <th
                            class="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-slate-400"
                          >
                            Ritmo
                          </th>
                          <th
                            class="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-slate-400 text-center"
                          >
                            Pos. Gral
                          </th>
                          <th
                            class="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-slate-400 text-center"
                          >
                            Pos. Cat
                          </th>
                          <th
                            class="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-slate-400 text-right"
                          >
                            Detalle
                          </th>
                        </tr>
                      </thead>
                      <tbody class="divide-y divide-slate-100">
                        <template
                          v-if="
                            (historyData as any)?.data &&
                            (historyData as any).data.length > 0
                          "
                        >
                          <tr
                            v-for="race in (historyData as any).data"
                            :key="race.id"
                            class="hover:bg-slate-50/30 transition-colors group"
                          >
                            <td class="px-6 py-5">
                              <div class="flex items-center gap-3">
                                <div
                                  class="size-10 rounded-lg bg-slate-100 overflow-hidden shrink-0 border border-slate-200"
                                >
                                  <img
                                    v-if="race.event?.thumbnail_url"
                                    :src="race.event?.thumbnail_url"
                                    class="size-full object-cover"
                                  />
                                </div>
                                <div class="min-w-0">
                                  <div
                                    class="font-bold text-sm leading-tight text-slate-800 font-montserrat uppercase truncate"
                                  >
                                    {{ race.event?.name }}
                                  </div>
                                  <div
                                    class="text-[10px] font-medium text-slate-400 truncate"
                                  >
                                    {{ race.event?.distance_km }}k •
                                    {{ race.event?.city }}
                                  </div>
                                </div>
                              </div>
                            </td>
                            <td
                              class="px-6 py-5 text-sm font-bold text-slate-500 whitespace-nowrap"
                            >
                              {{ formatDate(race.created_at) }}
                            </td>
                            <td class="px-6 py-5">
                              <span
                                class="text-sm font-bold text-slate-800 tracking-tight font-montserrat"
                                >{{ race.finish_time }}</span
                              >
                            </td>
                            <td class="px-6 py-5">
                              <span class="text-xs font-bold text-slate-500"
                                >{{ race.pace || "-" }}
                                <span
                                  v-if="race.pace"
                                  class="text-[10px] font-medium"
                                  >/km</span
                                ></span
                              >
                            </td>
                            <td class="px-6 py-5 text-center">
                              <span
                                class="text-sm font-bold text-slate-700 font-montserrat"
                                >{{ race.position_general || "-" }}</span
                              >
                            </td>
                            <td class="px-6 py-5 text-center">
                              <Badge
                                v-if="race.position_category"
                                variant="success"
                                class="bg-emerald-50 text-emerald-600 border-none font-bold text-[11px] ring-1 ring-emerald-500/10 px-2 py-0.5"
                              >
                                #{{ race.position_category }}
                              </Badge>
                              <span v-else class="text-slate-300">-</span>
                            </td>
                            <td class="px-6 py-5 text-right">
                              <button
                                class="size-8 rounded-full hover:bg-primary/10 text-slate-300 hover:text-primary flex items-center justify-center transition-all ml-auto"
                              >
                                <Eye class="size-5" />
                              </button>
                            </td>
                          </tr>
                        </template>
                        <tr v-else-if="!isHistoryPending">
                          <td
                            colspan="7"
                            class="px-6 py-20 text-center text-slate-400 font-medium italic"
                          >
                            Aún no tienes resultados registrados
                          </td>
                        </tr>
                        <tr v-else>
                          <td colspan="7" class="px-6 py-10 text-center">
                            <span
                              class="animate-pulse text-slate-300 font-bold uppercase tracking-widest text-xs"
                              >Cargando historial...</span
                            >
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>

                  <!-- Pagination -->
                  <div
                    class="p-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4 bg-slate-50/30"
                  >
                    <p
                      class="text-[11px] font-bold text-slate-400 uppercase tracking-wider"
                    >
                      Mostrando {{ (currentPage - 1) * pageSize + 1 }} a
                      {{
                        Math.min(
                          currentPage * pageSize,
                          (historyData as any)?.count || 0,
                        )
                      }}
                      de {{ (historyData as any)?.count || 0 }} carreras
                    </p>

                    <Pagination
                      v-if="totalPages > 1"
                      :total="(historyData as any)?.count || 0"
                      :items-per-page="pageSize"
                      :sibling-count="1"
                      show-edges
                      v-model:page="currentPage"
                    >
                      <PaginationContent
                        v-slot="{ items }"
                        class="flex items-center gap-1"
                      >
                        <PaginationFirst class="rounded-xl border-slate-200" />
                        <PaginationPrevious
                          class="rounded-xl border-slate-200"
                        />

                        <template v-for="(item, index) in items">
                          <PaginationItem
                            v-if="item.type === 'page'"
                            :key="index"
                            :value="item.value"
                          >
                            <Button
                              variant="ghost"
                              class="w-10 h-10 p-0 rounded-xl font-bold text-xs transition-all"
                              :class="
                                item.value === currentPage
                                  ? 'bg-primary text-white hover:bg-primary/90'
                                  : 'hover:bg-primary/10 hover:text-primary border border-transparent hover:border-primary/20'
                              "
                            >
                              {{ item.value }}
                            </Button>
                          </PaginationItem>
                          <PaginationEllipsis
                            v-else
                            :key="item.type"
                            :index="index"
                          />
                        </template>

                        <PaginationNext class="rounded-xl border-slate-200" />
                        <PaginationLast class="rounded-xl border-slate-200" />
                      </PaginationContent>
                    </Pagination>
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="logros" class="pt-8">
            <div
              class="py-32 text-center bg-white border border-dashed rounded-2xl"
            >
              <h3
                class="text-xl font-bold uppercase tracking-widest font-montserrat"
              >
                Sección en desarrollo
              </h3>
            </div>
          </TabsContent>
          <!-- Statistics and Settings placeholders -->
          <TabsContent value="estadisticas" class="pt-8">
            <div
              class="py-32 text-center bg-white border border-dashed rounded-2xl"
            >
              <h3
                class="text-xl font-bold uppercase tracking-widest font-montserrat"
              >
                Sección en desarrollo
              </h3>
            </div>
          </TabsContent>
          <TabsContent value="ajustes" class="pt-8">
            <div
              class="py-32 text-center bg-white border border-dashed rounded-2xl"
            >
              <h3
                class="text-xl font-bold uppercase tracking-widest font-montserrat"
              >
                Sección en desarrollo
              </h3>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </main>

    <Footer />
  </div>
</template>
