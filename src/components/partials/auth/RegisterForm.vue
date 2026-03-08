<script setup lang="ts">
import { ref } from "vue";
import { useRouter } from "vue-router";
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

const email = ref("");
const password = ref("");
const fullName = ref("");

const {
  mutate: register,
  isLoading,
  error,
} = useMutation({
  async mutation() {
    const { data, error } = await supabase.auth.signUp({
      email: email.value,
      password: password.value,
      options: {
        data: {
          full_name: fullName.value,
        },
      },
    });
    if (error) throw error;
    return data;
  },
  onSuccess() {
    router.push("/login");
  },
});

function onSubmit() {
  register();
}
</script>

<template>
  <Card class="w-full max-w-md mx-auto">
    <CardHeader>
      <CardTitle class="text-2xl">Crear Cuenta</CardTitle>
      <CardDescription> Ingresa tus datos para registrarte </CardDescription>
    </CardHeader>
    <CardContent>
      <form @submit.prevent="onSubmit" class="grid gap-4">
        <div class="grid gap-2">
          <Label for="full_name">Nombre completo</Label>
          <Input
            id="full_name"
            type="text"
            placeholder="Juan Pérez"
            v-model="fullName"
            required
          />
        </div>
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
          <Label for="password">Contraseña</Label>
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

        <Button type="submit" class="w-full mt-2" :disabled="isLoading">
          <Loader v-if="isLoading" class="animate-spin" />
          {{ isLoading ? "" : "Registrarse" }}
        </Button>
      </form>
    </CardContent>
    <CardFooter class="flex flex-col gap-2 relative">
      <div class="text-center text-sm text-muted-foreground w-full py-4">
        ¿Ya tienes una cuenta?
        <RouterLink to="/login" class="underline text-primary"
          >Inicia Sesión</RouterLink
        >
      </div>
    </CardFooter>
  </Card>
</template>
