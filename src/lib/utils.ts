import type { Event } from "@/types/extract";
import type { ClassValue } from "clsx";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import { computed } from "vue";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const eventStatus = (props: { event: Event }) =>
  computed(() => {
    const now = new Date();
    if (!props.event || !props.event.registration_closes) return "closed";

    const registrationOpens = props.event.registration_opens
      ? new Date(props.event.registration_opens)
      : null;
    const registrationCloses = new Date(props.event.registration_closes);

    // 1. Estado: LLENO
    if (props.event.status === "full") {
      return "full";
    }

    // 2. Estado: TERMINADO / CERRADO
    if (now > registrationCloses) {
      return "closed";
    }

    // Extra: Estado: PRÓXIMAMENTE
    if (registrationOpens && now < registrationOpens) {
      return "upcoming";
    }

    // 3. Estado: INSCRIBIRME
    return "open";
  });

export const formatEventDate = (dateString: string | undefined) => {
  if (!dateString) return "";
  const meses = [
    "Enero",
    "Febrero",
    "Marzo",
    "Abril",
    "Mayo",
    "Junio",
    "Julio",
    "Agosto",
    "Septiembre",
    "Octubre",
    "Noviembre",
    "Diciembre",
  ];

  const [anio, mes, dia] = dateString.split("-");
  return `${dia} de ${meses[parseInt(mes as string) - 1]}, ${anio}`;
};

export const formatStartTime = (timeString: string | undefined) => {
  if (!timeString) return "";
  const [hours, minutes] = timeString.split(":");
  const h = parseInt(hours as string);
  const ampm = h >= 12 ? "pm" : "am";
  const displayHours = h % 12 || 12;
  return `${displayHours.toString().padStart(2, "0")}:${minutes} ${ampm}`;
};

export const calculateCountdown = (
  dateString: string | undefined,
  nowValue: Date,
) => {
  if (!dateString) return null;
  const [anio, mes, dia] = dateString.split("-");
  const eventDate = new Date(
    parseInt(anio as string),
    parseInt(mes as string) - 1,
    parseInt(dia as string),
  );

  const diff = eventDate.getTime() - nowValue.getTime();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0 };
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

  return { days, hours, minutes };
};
