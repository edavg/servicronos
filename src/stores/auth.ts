import { defineStore } from "pinia";
import { computed, ref } from "vue";
import type { User, Session } from "@supabase/supabase-js";
import { supabase } from "@/lib/supabase";
import type { Profile } from "@/types/extract";
import { USER_ROLES, type UserRole } from "@/constants/roles";

export const useAuthStore = defineStore("auth", () => {
  const user = ref<User | null>(null);
  const session = ref<Session | null>(null);
  const profile = ref<Profile | null>(null);

  const userRole = computed(
    () => (profile.value?.role as UserRole) || USER_ROLES.RUNNER,
  );

  const isInitialized = ref(false);

  async function fetchProfile(userId: string) {
    const { data, error } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", userId)
      .single();

    if (!error) {
      profile.value = data;
    }
  }

  async function initializeAuth() {
    const { data } = await supabase.auth.getSession();
    session.value = data.session;
    user.value = data.session?.user ?? null;

    if (user.value) {
      await fetchProfile(user.value.id);
    }

    isInitialized.value = true;

    supabase.auth.onAuthStateChange(async (_event, newSession) => {
      session.value = newSession;
      user.value = newSession?.user ?? null;

      if (user.value) {
        await fetchProfile(user.value.id);
      } else {
        profile.value = null;
      }
    });
  }

  function clearAuth() {
    user.value = null;
    session.value = null;
    profile.value = null;
  }

  return {
    user,
    session,
    profile,
    isInitialized,
    initializeAuth,
    clearAuth,
    userRole,
  };
});
