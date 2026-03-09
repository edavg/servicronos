<script setup lang="ts">
import { ref } from "vue";
import { watchDebounced, onClickOutside } from "@vueuse/core";
import { supabase } from "@/lib/supabase";
import { useQuery } from "@pinia/colada";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import {
  Search as SearchIcon,
  Calendar,
  MapPin,
  Loader2,
  ChevronRight,
} from "lucide-vue-next";
import { useRouter } from "vue-router";

const router = useRouter();
const searchQuery = ref("");
const debouncedQuery = ref("");
const showResults = ref(false);
const searchContainer = ref<HTMLElement | null>(null);

const {
  data: results,
  isPending,
  refetch,
} = useQuery({
  key: ["search-events", debouncedQuery],
  async query() {
    if (debouncedQuery.value.length < 2) return [];
    const { data, error } = await supabase
      .from("events")
      .select("id, name, slug, event_date, thumbnail_url, city, distance_km")
      .ilike("name", `%${debouncedQuery.value}%`)
      .limit(5);

    if (error) throw error;
    return data;
  },
});

watchDebounced(
  searchQuery,
  (val) => {
    debouncedQuery.value = val;
    if (val.length >= 2) {
      refetch();
      showResults.value = true;
    } else {
      showResults.value = false;
    }
  },
  { debounce: 500 },
);

function navigateToEvent(slug: string) {
  router.push(`/eventos/${slug}`);
  showResults.value = false;
  searchQuery.value = "";
  debouncedQuery.value = "";
}

onClickOutside(searchContainer, () => {
  showResults.value = false;
});

const dateFormatter = new Intl.DateTimeFormat("es-ES", {
  day: "2-digit",
  month: "short",
});
</script>

<template>
  <div ref="searchContainer" class="relative w-full max-w-sm">
    <InputGroup class="border-0">
      <InputGroupInput
        v-model="searchQuery"
        placeholder="Buscar carrera..."
        @focus="searchQuery.length >= 2 && (showResults = true)"
      />
      <InputGroupAddon>
        <Loader2 v-if="isPending" class="size-4 animate-spin text-slate-400" />
        <SearchIcon v-else class="text-card-foreground size-4" />
      </InputGroupAddon>
    </InputGroup>

    <div
      v-if="showResults"
      class="absolute top-full lg:left-0 md:right-0 lg:right-auto mt-2 w-full min-w-[300px] md:w-[350px] bg-white rounded-2xl shadow-2xl border border-slate-100 overflow-hidden z-100"
    >
      <div v-if="results && results.length > 0" class="py-2">
        <div
          v-for="event in results"
          :key="event.id"
          @click="navigateToEvent(event.slug)"
          class="px-4 py-3 hover:bg-slate-50 cursor-pointer flex items-center gap-4 group"
        >
          <div
            class="size-12 rounded-xl bg-slate-100 overflow-hidden shrink-0 border border-slate-200"
          >
            <img
              v-if="event.thumbnail_url"
              :src="event.thumbnail_url"
              class="size-full object-cover"
            />
            <Calendar v-else class="size-full p-2 text-slate-300" />
          </div>
          <div class="flex-1 min-w-0">
            <h4
              class="font-bold text-sm text-slate-800 truncate uppercase font-montserrat"
            >
              {{ event.name }}
            </h4>
            <div
              class="flex items-center gap-3 text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-0.5 whitespace-nowrap"
            >
              <span class="flex items-center gap-1"
                ><Calendar class="size-3 text-primary" />
                {{ dateFormatter.format(new Date(event.event_date)) }}</span
              >
              <span class="flex items-center gap-1 truncate"
                ><MapPin class="size-3 text-primary" /> {{ event.city }}</span
              >
            </div>
          </div>
          <ChevronRight
            class="size-4 text-slate-300 group-hover:text-primary transition-colors shrink-0"
          />
        </div>
      </div>
      <div v-else-if="!isPending" class="p-8 text-center space-y-2">
        <SearchIcon class="size-8 text-muted-foreground mx-auto" />
        <p
          class="text-xs font-bold text-muted-foreground uppercase tracking-widest"
        >
          No se encontraron resultados
        </p>
      </div>
    </div>
  </div>
</template>
