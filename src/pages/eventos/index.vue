<script setup lang="ts">
import { ref, computed } from "vue";
import { useQuery } from "@pinia/colada";
import { supabase } from "@/lib/supabase";
import Header from "@/components/partials/layout/header.vue";
import Footer from "@/components/partials/layout/footer.vue";
import CardEvent from "@/components/partials/homepage/CardEvent.vue";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Search,
  MapPin,
  Calendar as CalendarIcon,
  FilterX,
  ArrowUpDown,
} from "lucide-vue-next";
import { CITIES } from "@/lib/constants";
import {
  DateFormatter,
  getLocalTimeZone,
  type DateValue,
} from "@internationalized/date";

const df = new DateFormatter("es-ES", {
  dateStyle: "medium",
});

// State for filters
const searchQuery = ref("");
const selectedCity = ref("all");
const selectedDate = ref<DateValue>();
const sortOrder = ref<"asc" | "desc">("asc");

const { data: events, isPending } = useQuery({
  async query() {
    const { data, error } = await supabase
      .from("events")
      .select("*")
      .order("event_date", { ascending: sortOrder.value === "asc" });

    if (error) throw error;
    return data;
  },
  key: () => ["events", sortOrder.value], // Re-fetch on sort change or handle in computed
});

// Computed for filtered events
const filteredEvents = computed(() => {
  if (!events.value) return [];

  return events.value.filter((event) => {
    // Search filter
    const matchesSearch =
      event.name.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
      (event.description || "")
        .toLowerCase()
        .includes(searchQuery.value.toLowerCase());

    // City filter
    const matchesCity =
      selectedCity.value === "all" || event.city === selectedCity.value;

    // Date filter (after selected date)
    let matchesDate = true;
    if (selectedDate.value) {
      const eventDate = new Date(event.event_date);
      const filterDate = selectedDate.value.toDate(getLocalTimeZone());
      // Just check if it's the same day or later
      matchesDate = eventDate >= filterDate;
    }

    return matchesSearch && matchesCity && matchesDate;
  });
});

function clearFilters() {
  searchQuery.value = "";
  selectedCity.value = "all";
  selectedDate.value = undefined;
  sortOrder.value = "asc";
}

const activeFiltersCount = computed(() => {
  let count = 0;
  if (searchQuery.value) count++;
  if (selectedCity.value !== "all") count++;
  if (selectedDate.value) count++;
  return count;
});
</script>

<template>
  <div class="min-h-screen flex flex-col bg-slate-50">
    <Header />

    <!-- Hero / Header Section -->
    <section class="bg-white border-b relative overflow-hidden pt-12 pb-12">
      <div class="container relative z-10">
        <div class="space-y-4">
          <h1
            class="text-4xl lg:text-5xl font-black tacking-tight leading-none uppercase"
          >
            <span class="text-primary">Carreras</span> & Eventos
          </h1>
        </div>
      </div>
    </section>

    <!-- Filters Section -->
    <section
      class="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b shadow-sm py-4"
    >
      <div class="container">
        <div class="flex flex-col lg:flex-row items-center gap-4">
          <!-- Search -->
          <div class="relative w-full lg:max-w-xs">
            <Search
              class="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-slate-400"
            />
            <Input
              v-model="searchQuery"
              placeholder="Buscar evento..."
              class="pl-10 h-11 bg-white border-slate-200 focus-visible:ring-primary"
            />
          </div>

          <!-- City -->
          <div class="w-full lg:max-w-[200px]">
            <Select v-model="selectedCity">
              <SelectTrigger class="h-11 bg-white border-slate-200">
                <div class="flex items-center gap-2 italic">
                  <MapPin class="size-4 text-slate-400" />
                  <SelectValue placeholder="Todas las ciudades" />
                </div>
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todas las ciudades</SelectItem>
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

          <!-- Date Picker -->
          <div class="w-full lg:max-w-[240px]">
            <Popover>
              <PopoverTrigger as-child>
                <Button
                  variant="outline"
                  class="w-full h-11 justify-start text-left font-normal border-slate-200 bg-white hover:bg-slate-50 transition-colors"
                >
                  <CalendarIcon class="mr-2 h-4 w-4 text-slate-400" />
                  <span v-if="selectedDate" class="text-slate-900 truncate">
                    Desde:
                    {{ df.format(selectedDate.toDate(getLocalTimeZone())) }}
                  </span>
                  <span v-else class="text-slate-500 italic"
                    >Fecha calendario...</span
                  >
                </Button>
              </PopoverTrigger>
              <PopoverContent class="w-auto p-0" align="start">
                <Calendar
                  v-model="selectedDate"
                  initial-focus
                  layout="month-and-year"
                />
              </PopoverContent>
            </Popover>
          </div>

          <!-- Sort Order -->
          <div class="w-full lg:max-w-[180px]">
            <Select v-model="sortOrder">
              <SelectTrigger class="h-11 bg-white border-slate-200">
                <div class="flex items-center gap-2">
                  <ArrowUpDown class="size-4 text-slate-400" />
                  <SelectValue placeholder="Ordenar por" />
                </div>
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="asc">Más cercanos primero</SelectItem>
                <SelectItem value="desc">Más lejanos primero</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <!-- Clear Filters -->
          <Button
            v-if="activeFiltersCount > 0"
            variant="ghost"
            size="icon"
            class="hidden lg:flex shrink-0 text-slate-400 hover:text-red-500 hover:bg-red-50"
            @click="clearFilters"
            title="Limpiar filtros"
          >
            <FilterX class="size-5" />
          </Button>
        </div>
      </div>
    </section>

    <!-- Content Section -->
    <main class="flex-1 py-12">
      <div class="container">
        <!-- Results Info -->
        <div class="flex items-center justify-between mb-8">
          <p class="text-slate-600 font-medium">
            Mostrando
            <span class="text-slate-900 font-bold">{{
              filteredEvents.length
            }}</span>
            eventos
          </p>
          <div v-if="activeFiltersCount > 0" class="flex items-center gap-2">
            <span
              class="text-xs text-slate-400 font-medium uppercase tracking-wider"
              >Filtros activos:</span
            >
            <div class="flex gap-1">
              <span
                v-for="i in activeFiltersCount"
                :key="i"
                class="size-2 rounded-full bg-primary animate-pulse"
              ></span>
            </div>
          </div>
        </div>

        <!-- Events Grid -->
        <div
          v-if="isPending"
          class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
        >
          <div v-for="i in 8" :key="i" class="space-y-4">
            <Skeleton class="aspect-video w-full rounded-xl" />
            <div class="space-y-2">
              <Skeleton class="h-6 w-3/4" />
              <Skeleton class="h-4 w-1/2" />
            </div>
            <Skeleton class="h-10 w-full rounded-lg" />
          </div>
        </div>

        <div
          v-else-if="filteredEvents.length === 0"
          class="flex flex-col items-center justify-center py-20 bg-white border-2 border-dashed rounded-3xl"
        >
          <div
            class="size-20 bg-slate-50 rounded-full flex items-center justify-center mb-6"
          >
            <Search class="size-10 text-slate-300" />
          </div>
          <h3 class="text-2xl font-bold text-slate-900 mb-2">
            No se encontraron eventos
          </h3>
          <p class="text-slate-500 mb-8 max-w-sm text-center">
            Prueba ajustando los filtros o buscando con otros términos.
          </p>
          <Button
            @click="clearFilters"
            variant="outline"
            class="rounded-full px-8"
          >
            Ver todos los eventos
          </Button>
        </div>

        <div
          v-else
          class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-12"
        >
          <CardEvent
            v-for="event in filteredEvents"
            :key="event.id"
            :event="event"
          />
        </div>
      </div>
    </main>

    <Footer />
  </div>
</template>
