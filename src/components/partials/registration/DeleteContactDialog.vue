<script setup lang="ts">
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

defineProps<{
  contactToDelete?: string | null;
  removeContact: (contact: string) => void;
}>();
</script>

<template>
  <AlertDialog :open="!!contactToDelete">
    <AlertDialogContent>
      <AlertDialogHeader>
        <AlertDialogTitle>¿Eliminar contacto de emergencia?</AlertDialogTitle>
        <AlertDialogDescription>
          Esta acción no se puede deshacer. El contacto será eliminado
          permanentemente.
        </AlertDialogDescription>
      </AlertDialogHeader>
      <AlertDialogFooter>
        <AlertDialogCancel @click="contactToDelete = null"
          >Cancelar</AlertDialogCancel
        >
        <AlertDialogAction
          @click="contactToDelete && removeContact(contactToDelete)"
        >
          <span>Eliminar</span>
        </AlertDialogAction>
      </AlertDialogFooter>
    </AlertDialogContent>
  </AlertDialog>
</template>
