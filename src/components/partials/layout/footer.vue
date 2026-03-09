<script setup lang="ts">
import Cronos from "@/assets/cronos.svg";
import { AtSign, Medal } from "lucide-vue-next";
</script>
<template>
  <footer>
    <div
      class="container py-12 lg:py-24 grid md:grid-cols-3 lg:grid-cols-4 gap-4 text-card-foreground text-sm"
    >
      <div class="space-y-6 md:col-span-2 lg:col-span-1">
        <div class="flex gap-1 items-center">
          <img :src="Cronos" alt="Cronos" class="h-7 w-7" />
          <span
            class="text-xl font-black text-primary -tracking-widest select-none pointer-events-none"
            >SERVICRONOS</span
          >
        </div>
        <p>
          Líderes en cronometraje deportivo y gestión de eventos de alto
          rendimiento en Latinoamérica.
        </p>
        <div class="flex items-center gap-1 text-primary">
          <div
            class="flex items-center justify-center bg-primary/5 rounded-full p-2"
          >
            <Medal />
          </div>
          <div
            class="flex items-center justify-center bg-primary/5 rounded-full p-2"
          >
            <AtSign />
          </div>
        </div>
      </div>
      <div class="space-y-6">
        <p class="font-bold text-base text-black">Atletas</p>
        <ul class="space-y-2">
          <li>
            <RouterLink to="/profile">Mi Perfil</RouterLink>
          </li>
          <li>
            <a href="#">Mis resultados</a>
          </li>
          <li>
            <a href="#">Certificados</a>
          </li>
          <li>
            <a href="#">Ranking</a>
          </li>
        </ul>
      </div>
      <div class="space-y-6">
        <p class="font-bold text-base text-black">ORGANIZADORES</p>
        <ul class="space-y-2">
          <li>
            <a href="#">Servicios</a>
          </li>
          <li>
            <a href="#">Cronometraje</a>
          </li>
          <li>
            <a href="#">Marketing</a>
          </li>
          <li>
            <a href="#">Contacto</a>
          </li>
        </ul>
      </div>
      <div class="space-y-6">
        <p class="font-bold text-base text-black">LEGAL</p>
        <ul class="space-y-2">
          <li>
            <a href="#">Privacidad</a>
          </li>

          <li>
            <a href="#">Términos</a>
          </li>
          <li>
            <a href="#">Soporte</a>
          </li>
        </ul>
      </div>
    </div>
  </footer>
</template>
