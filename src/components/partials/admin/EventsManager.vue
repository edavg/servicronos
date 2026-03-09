<script setup lang="ts">
import { ref } from "vue";
import { Button } from "@/components/ui/button";
import { Plus, Edit2, Users } from "lucide-vue-next";
import EventForm from "./EventForm.vue";
import EventRegistrations from "./EventRegistrations.vue";
import { useQuery } from "@pinia/colada";
import { supabase } from "@/lib/supabase";

const {
  data: events,
  isPending,
  refresh,
} = useQuery({
  async query() {
    const { data, error } = await supabase
      .from("events")
      .select("*")
      .order("event_date", { ascending: false });

    if (error) throw new Error(error.message);
    return data;
  },
  key: ["dashboard", "events"],
});

const editingEventId = ref<string | null>(null);
const isCreating = ref(false);
const viewedRegistrationsEvent = ref<{ id: string; name: string } | null>(null);

function editEvent(id: string) {
  editingEventId.value = id;
}

function viewRegistrations(id: string, name: string) {
  viewedRegistrationsEvent.value = { id, name };
}

function createEvent() {
  isCreating.value = true;
}

function handleCancel() {
  editingEventId.value = null;
  isCreating.value = false;
  viewedRegistrationsEvent.value = null;
}

async function handleSaved() {
  handleCancel();
  refresh();
}
</script>

<template>
  <div v-if="viewedRegistrationsEvent">
    <EventRegistrations
      :event-id="viewedRegistrationsEvent.id"
      :event-name="viewedRegistrationsEvent.name"
      @back="handleCancel"
    />
  </div>
  <div v-else-if="editingEventId || isCreating">
    <EventForm
      :event-id="editingEventId"
      @cancel="handleCancel"
      @saved="handleSaved"
    />
  </div>
  <div v-else class="@container space-y-6">
    <div class="flex items-center justify-between">
      <div>
        <h2 class="text-2xl font-bold tracking-tight">Eventos</h2>
        <p class="text-muted-foreground">
          Administra las carreras y eventos del sistema.
        </p>
      </div>
      <Button @click="createEvent" class="gap-2">
        <Plus class="size-4" /> Nuevo Evento
      </Button>
    </div>

    <div v-if="isPending" class="py-12 text-center text-muted-foreground">
      Cargando eventos...
    </div>
    <div
      v-else-if="events && events.length === 0"
      class="py-12 text-center border rounded-lg bg-white"
    >
      <p class="text-muted-foreground">No hay eventos registrados.</p>
    </div>
    <div
      v-else
      class="grid grid-cols-1 @xl:grid-cols-2 @4xl:grid-cols-3 @7xl:grid-cols-4 gap-6"
    >
      <div
        v-for="event in events"
        :key="event.id"
        class="border rounded-lg bg-white overflow-hidden shadow-sm flex flex-col group transition-all hover:shadow-md"
      >
        <div class="aspect-video w-full bg-muted relative overflow-hidden">
          <img
            v-if="event.thumbnail_url || event.banner_url"
            :src="event.thumbnail_url || event.banner_url || ''"
            class="absolute inset-0 object-cover w-full h-full"
          />
          <div
            v-else
            class="absolute inset-0 flex items-center justify-center text-muted-foreground text-sm"
          >
            Sin imagen
          </div>
        </div>
        <div class="p-4 flex-1 flex flex-col">
          <h3 class="font-semibold line-clamp-1 text-lg mb-1">
            {{ event.name }}
          </h3>
          <p class="text-xs text-muted-foreground mb-4">
            {{ new Date(event.event_date).toLocaleDateString() }} -
            {{ event.city }}
          </p>
          <div class="mt-auto flex justify-between gap-2 pt-4 border-t">
            <Button
              variant="outline"
              size="sm"
              class="flex-1 text-xs"
              @click="viewRegistrations(event.id, event.name)"
            >
              <Users class="size-3.5 mr-1.5" /> Inscritos
            </Button>
            <Button
              variant="outline"
              size="sm"
              class="flex-1 text-xs"
              @click="editEvent(event.id)"
            >
              <Edit2 class="size-3.5 mr-1.5" /> Editar
            </Button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
