import { Mars, Venus } from "lucide-vue-next";

export const GENDERS = [
  { value: "male", label: "Masculino", icon: Mars },
  { value: "female", label: "Femenino", icon: Venus },
] as const;

export const NATIONALITIES = [
  { value: "py", label: "Paraguay" },
  { value: "ar", label: "Argentina" },
  { value: "br", label: "Brasil" },
  { value: "us", label: "Estados Unidos" },
  { value: "es", label: "España" },
] as const;

export const CITIES = [
  { value: "asu", label: "Asunción" },
  { value: "slu", label: "San Lorenzo" },
  { value: "cde", label: "Ciudad del Este" },
  { value: "enc", label: "Encarnación" },
] as const;

export const RELATIONSHIPS = [
  { label: "Padre", value: "Padre" },
  { label: "Madre", value: "Madre" },
  { label: "Hermano/a", value: "Hermano/a" },
  { label: "Pareja", value: "Pareja" },
  { label: "Hijo/a", value: "Hijo/a" },
  { label: "Amigo/a", value: "Amigo/a" },
  { label: "Otro", value: "Otro" },
];
