<script setup lang="ts">
import { ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import { useMutation } from "@pinia/colada";
import { supabase } from "@/lib/supabase";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Loader } from "lucide-vue-next";

const router = useRouter();
const route = useRoute();

const email = ref("");
const password = ref("");

const {
  mutate: login,
  isLoading,
  error,
} = useMutation({
  async mutation() {
    const { data, error } = await supabase.auth.signInWithPassword({
      email: email.value,
      password: password.value,
    });
    if (error) throw error;
    return data;
  },
  onSuccess() {
    const redirectPath = (route.query.redirect as string) || "/";
    router.push(redirectPath);
  },
});

function onSubmit() {
  login();
}
</script>

<template>
  <Card class="w-full max-w-md mx-auto">
    <CardHeader>
      <CardTitle class="text-2xl">Iniciar Sesión</CardTitle>
      <CardDescription>
        Ingresa tu correo electrónico para acceder a tu cuenta
      </CardDescription>
    </CardHeader>
    <CardContent>
      <form @submit.prevent="onSubmit" class="grid gap-4">
        <div class="grid gap-2">
          <Label for="email">Correo electrónico</Label>
          <Input
            id="email"
            type="email"
            placeholder="ejemplo@correo.com"
            v-model="email"
            required
          />
        </div>
        <div class="grid gap-2">
          <div class="flex items-center">
            <Label for="password">Contraseña</Label>
            <a
              href="#"
              class="ml-auto inline-block text-sm underline text-muted-foreground"
            >
              ¿Olvidaste tu contraseña?
            </a>
          </div>
          <Input
            id="password"
            type="password"
            placeholder="********"
            v-model="password"
            required
          />
        </div>

        <div v-if="error" class="text-sm text-destructive">
          {{ error.message }}
        </div>

        <Button type="submit" class="w-full" :disabled="isLoading">
          <Loader v-if="isLoading" class="animate-spin" />
          {{ isLoading ? "" : "Iniciar Sesión" }}
        </Button>
      </form>
    </CardContent>
    <CardFooter class="flex flex-col gap-2 relative">
      <div class="mt-4 text-center text-sm text-muted-foreground">
        ¿No tienes una cuenta?
        <RouterLink to="/register" class="underline text-primary"
          >Regístrate</RouterLink
        >
      </div>
    </CardFooter>
  </Card>
</template>
