<route lang="yaml">
meta:
  requiresAuth: true
</route>

<script setup lang="ts">
import RegistrationHeader from "@/components/partials/registration/registrationHeader.vue";
import RegistrationFooter from "@/components/partials/registration/registrationFooter.vue";
import EventSummary from "@/components/partials/registration/EventSummary.vue";
import StepPersonalData from "@/components/partials/registration/StepPersonalData.vue";
import EmergencyContactsManager from "@/components/partials/registration/EmergencyContactsManager.vue";
import BillingDataForm from "@/components/partials/registration/BillingDataForm.vue";
import StepTeam from "@/components/partials/registration/StepTeam.vue";
import StepCompetition from "@/components/partials/registration/StepCompetition.vue";
import StepPayment from "@/components/partials/registration/StepPayment.vue";

import { useRegistrationBySlug } from "@/loaders";
import { ArrowLeft, ArrowRight } from "lucide-vue-next";
import { formatEventDate } from "@/lib/utils";
import Button from "@/components/ui/button/Button.vue";
import { ref, watchEffect } from "vue";
import { GENDERS } from "@/lib/constants";
import { Skeleton } from "@/components/ui/skeleton";
import { useAuthStore } from "@/stores/auth";
import { parseDate, type DateValue } from "@internationalized/date";

const { data, isPending } = useRegistrationBySlug();
const authStore = useAuthStore();

const formData = ref({
  full_name: "",
  cedula: "",
  phone: "",
  email: "",
  birth_date: "",
  gender: "",
  nationality: "",
  city: "",
  wants_invoice: false,
  ruc: "",
  razon_social: "",
  team_id: null as string | null,
});

const deseaFactura = ref(false);
const birthDateValue = ref<DateValue>();
const currentStep = ref(1);

function nextStep() {
  if (currentStep.value < 4) {
    currentStep.value++;
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

function prevStep() {
  if (currentStep.value > 1) {
    currentStep.value--;
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

watchEffect(() => {
  if (authStore.profile) {
    formData.value.full_name = authStore.profile.full_name || "";
    formData.value.cedula = authStore.profile.cedula || "";
    formData.value.phone = authStore.profile.phone || "";
    formData.value.city = authStore.profile.city || "";
    formData.value.nationality = authStore.profile.nationality || "";
    formData.value.gender = authStore.profile.gender || GENDERS[0].value;
    formData.value.ruc = authStore.profile.ruc || "";
    formData.value.razon_social = authStore.profile.razon_social || "";

    if (authStore.profile.birth_date) {
      try {
        birthDateValue.value = parseDate(authStore.profile.birth_date);
      } catch (e) {
        console.error("Error parsing date", e);
      }
    }
  }

  if (authStore.user) {
    formData.value.email = authStore.user.email || "";
  }
});

const formattedDate = ref("");
watchEffect(() => {
  if (data.value?.event_date) {
    formattedDate.value = formatEventDate(data.value.event_date);
  }
});
</script>

<template>
  <RegistrationHeader :slug="data?.slug" v-model="currentStep" />

  <div v-if="isPending" class="container flex flex-col gap-6 py-6">
    <Skeleton class="h-24 w-full rounded-lg" />
    <div class="flex flex-col lg:flex-row gap-6">
      <Skeleton class="h-148 flex-1 rounded-lg" />
      <Skeleton class="h-148 w-full lg:w-80 rounded-lg" />
    </div>
    <Skeleton class="h-52 w-full rounded-lg" />
  </div>

  <main v-else-if="data" class="bg-slate-50/50 min-h-[calc(100vh-80px)]">
    <EventSummary :event="data" :formatted-date="formattedDate" />

    <!-- STEP 1: DATOS -->
    <div v-if="currentStep === 1">
      <section>
        <div class="container flex flex-col lg:flex-row gap-6">
          <StepPersonalData
            v-model="formData"
            v-model:birth-date-value="birthDateValue"
          />
          <aside class="lg:w-96 shrink-0">
            <EmergencyContactsManager />
          </aside>
        </div>
      </section>

      <BillingDataForm
        v-model="formData"
        v-model:desea-factura="deseaFactura"
      />
    </div>

    <!-- STEP 2: EQUIPO -->
    <StepTeam v-if="currentStep === 2" v-model="formData.team_id" />

    <!-- STEP 3: COMPETENCIA -->
    <StepCompetition v-if="currentStep === 3" />

    <!-- STEP 4: PAGO -->
    <StepPayment v-if="currentStep === 4" />

    <section class="mt-12 py-6">
      <div class="container flex justify-between items-center">
        <Button
          v-if="currentStep > 1"
          variant="outline"
          size="lg"
          @click="prevStep"
          class="gap-2"
        >
          <ArrowLeft class="size-4" /> Anterior
        </Button>
        <div v-else />

        <Button
          v-if="currentStep < 4"
          variant="action"
          size="action"
          class="px-8 py-6"
          @click="nextStep"
        >
          Siguiente paso <ArrowRight />
        </Button>
        <Button
          v-else
          variant="action"
          size="action"
          class="px-12 py-6 bg-secondary shadow-secondary hover:bg-secondary/80"
        >
          CONFIRMAR Y PAGAR
        </Button>
      </div>
    </section>
  </main>

  <RegistrationFooter />
</template>
