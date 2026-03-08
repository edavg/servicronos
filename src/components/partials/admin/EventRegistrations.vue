<script setup lang="ts">
import { ref, onMounted } from "vue";
import { supabase } from "@/lib/supabase";
import { Button } from "@/components/ui/button";
import {
  ArrowLeft,
  Download,
  User,
  Phone,
  Mail,
  Calendar,
  CheckCircle2,
  Clock,
  XCircle,
  Loader2,
} from "lucide-vue-next";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

const props = defineProps<{
  eventId: string;
  eventName: string;
}>();

const emit = defineEmits<{
  (e: "back"): void;
}>();

const registrations = ref<any[]>([]);
const isPending = ref(true);

async function fetchRegistrations() {
  isPending.value = true;
  try {
    const { data, error } = await supabase
      .from("registrations")
      .select(
        `
        *,
        category:event_categories(name)
      `,
      )
      .eq("event_id", props.eventId)
      .order("created_at", { ascending: false });

    if (error) throw error;
    registrations.value = data || [];
  } catch (err) {
    console.error("Error fetching registrations:", err);
  } finally {
    isPending.value = false;
  }
}

onMounted(() => {
  fetchRegistrations();
});

function getStatusVariant(status: string | null): any {
  switch (status?.toLowerCase()) {
    case "paid":
    case "confirmed":
      return "success";
    case "pending":
      return "secondary"; // fallback instead of warning if warning isn't in badge variants
    case "cancelled":
      return "destructive";
    default:
      return "outline";
  }
}

function getStatusLabel(status: string | null) {
  switch (status?.toLowerCase()) {
    case "paid":
      return "Pagado";
    case "confirmed":
      return "Confirmado";
    case "pending":
      return "Pendiente";
    case "cancelled":
      return "Cancelado";
    default:
      return status || "Sin estado";
  }
}

function exportToCSV() {
  if (!registrations.value || registrations.value.length === 0) return;

  const headers = [
    "Nombre",
    "Cédula",
    "Email",
    "Teléfono",
    "Categoría",
    "Talle",
    "Estado",
    "Fecha",
  ];
  const rows = registrations.value.map((r) => [
    `"${r.full_name}"`,
    `"${r.cedula}"`,
    `"${r.email}"`,
    `"${r.phone}"`,
    `"${r.category?.name || "N/A"}"`,
    `"${r.tshirt_size || "N/A"}"`,
    `"${getStatusLabel(r.status)}"`,
    `"${new Date(r.created_at || "").toLocaleDateString()}"`,
  ]);

  const csvContent = [
    headers.join(","),
    ...rows.map((row) => row.join(",")),
  ].join("\n");

  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const link = document.createElement("a");
  const url = URL.createObjectURL(blob);
  link.setAttribute("href", url);
  link.setAttribute(
    "download",
    `registrados_${props.eventName.replace(/\s+/g, "_")}.csv`,
  );
  link.style.visibility = "hidden";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
</script>

<template>
  <div class="space-y-6">
    <div class="flex items-center justify-between">
      <div class="flex items-center gap-4">
        <Button variant="ghost" size="icon" @click="emit('back')">
          <ArrowLeft class="size-4" />
        </Button>
        <div>
          <h2 class="text-2xl font-bold tracking-tight">Inscritos</h2>
          <p class="text-muted-foreground">{{ eventName }}</p>
        </div>
      </div>
      <Button
        variant="outline"
        @click="exportToCSV"
        :disabled="!registrations?.length"
      >
        <Download class="size-4 mr-2" /> Exportar CSV
      </Button>
    </div>

    <div
      v-if="isPending"
      class="flex flex-col items-center justify-center py-12 space-y-4"
    >
      <Loader2 class="size-8 text-primary animate-spin" />
      <p class="text-muted-foreground font-medium">
        Cargando lista de inscritos...
      </p>
    </div>

    <div
      v-else-if="registrations.length === 0"
      class="py-12 text-center border-2 border-dashed rounded-xl bg-white/50"
    >
      <div
        class="size-12 bg-muted rounded-full flex items-center justify-center mx-auto mb-4"
      >
        <User class="size-6 text-muted-foreground" />
      </div>
      <h3 class="font-semibold text-lg">No hay inscritos aún</h3>
      <p class="text-muted-foreground">
        Todavía nadie se ha registrado para este evento.
      </p>
    </div>

    <div v-else class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
      <div
        v-for="reg in registrations"
        :key="reg.id"
        class="bg-white border rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-200"
      >
        <div class="p-5 space-y-4">
          <!-- Header: Name & Status -->
          <div class="flex justify-between items-start">
            <div class="space-y-1">
              <h3 class="font-bold text-lg leading-tight">
                {{ reg.full_name }}
              </h3>
              <p
                class="text-xs font-medium text-muted-foreground uppercase tracking-wider"
              >
                CI: {{ reg.cedula }}
              </p>
            </div>
            <Badge :variant="getStatusVariant(reg.status)">
              <component
                :is="
                  reg.status === 'paid'
                    ? CheckCircle2
                    : reg.status === 'pending'
                      ? Clock
                      : XCircle
                "
                class="size-3 mr-1"
              />
              {{ getStatusLabel(reg.status) }}
            </Badge>
          </div>

          <Separator />

          <!-- Details Grid -->
          <div class="grid grid-cols-2 gap-y-3 gap-x-2 text-sm">
            <div
              class="flex items-center gap-2 text-muted-foreground overflow-hidden"
            >
              <Mail class="size-3.5 shrink-0" />
              <span class="truncate" :title="reg.email">{{ reg.email }}</span>
            </div>
            <div
              class="flex items-center gap-2 text-muted-foreground justify-end"
            >
              <Phone class="size-3.5 shrink-0" />
              <span>{{ reg.phone }}</span>
            </div>
            <div class="flex items-center gap-2">
              <div
                class="size-2 rounded-full bg-primary/20 flex items-center justify-center"
              >
                <div class="size-1 rounded-full bg-primary"></div>
              </div>
              <span class="font-medium text-xs">{{
                reg.category?.name || "Gral"
              }}</span>
            </div>
            <div class="flex items-center gap-2 justify-end">
              <Badge
                variant="outline"
                class="text-[10px] font-bold h-5 uppercase"
              >
                {{ reg.tshirt_size || "S/T" }}
              </Badge>
            </div>
          </div>

          <!-- Footer: Date -->
          <div
            class="pt-2 flex items-center justify-between text-[11px] text-muted-foreground border-t"
          >
            <div class="flex items-center gap-1">
              <Calendar class="size-3" />
              <span
                >Inscrito el
                {{ new Date(reg.created_at || "").toLocaleDateString() }}</span
              >
            </div>
            <span
              v-if="reg.bib_number"
              class="font-mono bg-muted px-1.5 py-0.5 rounded"
            >
              Dorsal: #{{ reg.bib_number }}
            </span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
