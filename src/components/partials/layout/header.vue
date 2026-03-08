<script setup lang="ts">
import { computed } from "vue";
import { useRouter, RouterLink } from "vue-router";
import { useAuthStore } from "@/stores/auth";
import { supabase } from "@/lib/supabase";
import Cronos from "@/assets/cronos.svg";
import LoginPlaceHolder from "@/assets/login-placeholder.png";
import { Button } from "@/components/ui/button";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import {
  Menu,
  Search,
  Calendar,
  Trophy,
  Users,
  LayoutDashboard,
  LogOut,
  LogIn,
} from "lucide-vue-next";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet";

const router = useRouter();
const authStore = useAuthStore();

const userInitial = computed(() => {
  const name =
    authStore.user?.user_metadata?.full_name || authStore.user?.email || "?";
  return name.charAt(0).toUpperCase();
});

async function handleLogout() {
  await supabase.auth.signOut();
  authStore.clearAuth();
  router.push("/");
}
</script>

<template>
  <header class="bg-white py-4 sticky top-0 z-50 border-b">
    <div class="flex justify-between gap-6 container">
      <RouterLink to="/" class="flex gap-1 items-center shrink-0">
        <img :src="Cronos" alt="Cronos" class="h-7 w-7" />
        <span
          class="text-xl font-black text-primary -tracking-widest select-none pointer-events-none"
          >SERVICRONOS</span
        >
      </RouterLink>

      <!-- Desktop Navigation -->
      <div class="hidden lg:flex items-center gap-6">
        <RouterLink
          to="/calendarios"
          class="text-sm font-bold uppercase tracking-wider hover:text-primary transition-colors"
          >Calendario</RouterLink
        >
        <RouterLink
          to="/clubes"
          class="text-sm font-bold uppercase tracking-wider hover:text-primary transition-colors"
          >Clubes</RouterLink
        >
        <RouterLink
          to="/resultados"
          class="text-sm font-bold uppercase tracking-wider hover:text-primary transition-colors"
          >Resultados</RouterLink
        >
      </div>

      <div class="hidden md:flex items-center gap-4">
        <InputGroup class="border-0 bg-muted/50 rounded-full px-2">
          <InputGroupInput
            class="bg-transparent"
            placeholder="Buscar carrera..."
          />
          <InputGroupAddon>
            <Search class="text-card-foreground size-4" />
          </InputGroupAddon>
        </InputGroup>

        <template v-if="authStore.profile?.role === 'admin'">
          <RouterLink to="/dashboard">
            <Button
              variant="ghost"
              size="sm"
              class="font-bold uppercase text-xs"
              >Admin</Button
            >
          </RouterLink>
        </template>

        <template v-if="!authStore.session">
          <RouterLink to="/login">
            <Button variant="action" size="action"> Login </Button>
          </RouterLink>
          <img
            :src="LoginPlaceHolder"
            class="size-10 pointer-events-none select-none rounded-full border-2 border-primary/20"
            aria-hidden="true"
            alt="Login icon"
          />
        </template>

        <template v-else>
          <Button
            variant="ghost"
            size="sm"
            class="text-muted-foreground font-bold"
            @click="handleLogout"
          >
            SALIR
          </Button>
          <RouterLink to="/profile">
            <Button
              class="size-10 rounded-full font-black text-base shadow-lg shadow-primary/20 border-2 border-primary/20"
            >
              {{ userInitial }}
            </Button>
          </RouterLink>
        </template>
      </div>

      <!-- Mobile Menu Button (Sheet Trigger) -->
      <div class="md:hidden flex items-center gap-2">
        <Sheet>
          <SheetTrigger as-child>
            <Button
              variant="ghost"
              size="icon"
              class="rounded-full hover:bg-primary/10"
            >
              <Menu class="size-6" />
            </Button>
          </SheetTrigger>
          <SheetContent
            side="right"
            class="w-[300px] sm:w-[350px] p-0 flex flex-col"
          >
            <SheetHeader class="p-6 border-b text-left">
              <div class="flex items-center gap-2">
                <img :src="Cronos" alt="Cronos" class="h-6 w-6" />
                <SheetTitle
                  class="text-xl font-black text-primary tracking-tighter"
                >
                  SERVICRONOS
                </SheetTitle>
              </div>
            </SheetHeader>

            <!-- Mobile Navigation Links -->
            <div class="flex-1 overflow-y-auto py-4">
              <nav class="flex flex-col gap-1 px-4">
                <SheetClose as-child>
                  <RouterLink
                    to="/calendarios"
                    class="flex items-center gap-3 p-3 rounded-lg hover:bg-muted font-bold uppercase text-sm tracking-wide"
                  >
                    <Calendar class="size-4 text-primary" />
                    Calendario
                  </RouterLink>
                </SheetClose>
                <SheetClose as-child>
                  <RouterLink
                    to="/clubes"
                    class="flex items-center gap-3 p-3 rounded-lg hover:bg-muted font-bold uppercase text-sm tracking-wide"
                  >
                    <Users class="size-4 text-primary" />
                    Clubes
                  </RouterLink>
                </SheetClose>
                <SheetClose as-child>
                  <RouterLink
                    to="/resultados"
                    class="flex items-center gap-3 p-3 rounded-lg hover:bg-muted font-bold uppercase text-sm tracking-wide"
                  >
                    <Trophy class="size-4 text-primary" />
                    Resultados
                  </RouterLink>
                </SheetClose>

                <div
                  v-if="authStore.profile?.role === 'admin'"
                  class="mt-4 pt-4 border-t border-dashed"
                >
                  <SheetClose as-child>
                    <RouterLink
                      to="/dashboard"
                      class="flex items-center gap-3 p-3 rounded-lg bg-primary/10 text-primary font-bold uppercase text-sm tracking-wide"
                    >
                      <LayoutDashboard class="size-4" />
                      Dashboard Admin
                    </RouterLink>
                  </SheetClose>
                </div>
              </nav>
            </div>

            <!-- Mobile Auth Section -->
            <div class="p-6 border-t mt-auto mb-6">
              <template v-if="!authStore.session">
                <SheetClose as-child>
                  <RouterLink to="/login" class="w-full">
                    <Button variant="action" class="w-full h-12 gap-2 text-sm">
                      <LogIn class="size-4" /> INICIAR SESIÓN
                    </Button>
                  </RouterLink>
                </SheetClose>
              </template>
              <template v-else>
                <div class="space-y-4">
                  <SheetClose as-child>
                    <RouterLink
                      to="/profile"
                      class="flex items-center gap-4 p-2 rounded-xl border-2 border-primary/10 bg-slate-50"
                    >
                      <div
                        class="size-12 rounded-full bg-primary flex items-center justify-center text-white font-black text-xl shadow-md"
                      >
                        {{ userInitial }}
                      </div>
                      <div class="flex flex-col">
                        <span
                          class="font-bold text-sm uppercase truncate max-w-[140px]"
                        >
                          {{
                            authStore.user?.user_metadata?.full_name ||
                            "Mi Perfil"
                          }}
                        </span>
                        <span
                          class="text-[10px] text-muted-foreground font-medium truncate max-w-[140px]"
                        >
                          {{ authStore.user?.email }}
                        </span>
                      </div>
                    </RouterLink>
                  </SheetClose>
                  <Button
                    variant="outline"
                    class="w-full h-11 gap-2 text-xs font-bold uppercase tracking-widest border-red-100 text-red-500 hover:bg-red-50 hover:text-red-600"
                    @click="handleLogout"
                  >
                    <LogOut class="size-3.5" /> Cerrar Sesión
                  </Button>
                </div>
              </template>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </div>
  </header>
</template>
