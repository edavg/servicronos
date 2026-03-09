<route lang="yaml">
meta:
  requiresAuth: true
  requiresAdmin: true
</route>

<script setup lang="ts">
import { ref } from "vue";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarProvider,
  SidebarInset,
  SidebarHeader,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import {
  ImageIcon,
  LayoutDashboard,
  FlagIcon,
  Users,
  ArrowLeft,
} from "lucide-vue-next";
import EventsManager from "@/components/partials/admin/EventsManager.vue";
import BannersManager from "@/components/partials/admin/BannersManager.vue";
import UsersManager from "@/components/partials/admin/UsersManager.vue";
import TeamsManager from "@/components/partials/admin/TeamsManager.vue";
import Logo from "@/components/logo.vue";
import { RouterLink } from "vue-router";
import { USER_ROLES } from "@/constants/roles";
import { useAuthStore } from "@/stores/auth";

const activeTab = ref<"overview" | "events" | "banners" | "users" | "teams">(
  "overview",
);
const { userRole } = useAuthStore();
</script>

<template>
  <SidebarProvider>
    <Sidebar>
      <SidebarHeader class="p-4 border-b">
        <div class="flex items-center gap-2">
          <RouterLink to="/">
            <ArrowLeft />
          </RouterLink>
          <h2 class="text-lg font-bold text-primary flex items-center gap-2">
            <Logo />
            <span
              class="text-xs font-normal text-muted-foreground bg-muted px-2 py-1 rounded"
              >Admin</span
            >
          </h2>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Administración</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton
                  :is-active="activeTab === 'overview'"
                  @click="activeTab = 'overview'"
                >
                  <LayoutDashboard class="size-4" />
                  <span>Resumen</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem v-if="userRole === USER_ROLES.ADMIN">
                <SidebarMenuButton
                  :is-active="activeTab === 'users'"
                  @click="activeTab = 'users'"
                >
                  <Users class="size-4" />
                  <span>Usuarios</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton
                  :is-active="activeTab === 'events'"
                  @click="activeTab = 'events'"
                >
                  <FlagIcon class="size-4" />
                  <span>Eventos / Carreras</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton
                  :is-active="activeTab === 'teams'"
                  @click="activeTab = 'teams'"
                >
                  <Users class="size-4" />
                  <span>Equipos (Teams)</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton
                  :is-active="activeTab === 'banners'"
                  @click="activeTab = 'banners'"
                >
                  <ImageIcon class="size-4" />
                  <span>Banners Promocionales</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>

    <SidebarInset>
      <header class="h-14 border-b flex items-center px-4 gap-4">
        <SidebarTrigger />
        <h1 class="font-semibold" v-if="activeTab === 'overview'">
          Resumen General
        </h1>
        <h1 class="font-semibold" v-else-if="activeTab === 'events'">
          Gestión de Eventos
        </h1>
        <h1 class="font-semibold" v-else-if="activeTab === 'users'">
          Gestión de Usuarios
        </h1>
        <h1 class="font-semibold" v-else-if="activeTab === 'banners'">
          Gestión de Banners
        </h1>
        <h1 class="font-semibold" v-else-if="activeTab === 'teams'">
          Gestión de Equipos (Teams)
        </h1>
      </header>
      <main class="flex-1 overflow-auto p-6 md:p-8 bg-muted/20">
        <div v-if="activeTab === 'overview'" class="space-y-4">
          <p class="text-muted-foreground">
            Bienvenido al panel. Selecciona una opción en el menú lateral para
            administrar la plataforma.
          </p>
        </div>

        <EventsManager v-if="activeTab === 'events'" />
        <BannersManager v-if="activeTab === 'banners'" />
        <UsersManager v-if="activeTab === 'users'" />
        <TeamsManager v-if="activeTab === 'teams'" />
      </main>
    </SidebarInset>
  </SidebarProvider>
</template>
