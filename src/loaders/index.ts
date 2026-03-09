import { defineColadaLoader } from "vue-router/experimental/pinia-colada";
import { supabase } from "@/lib/supabase";

//homepage
export const useBannerData = defineColadaLoader({
  async query() {
    const { data } = await supabase.from("banners").select(
      `
      *,
      event:events (slug)
      `,
    );
    return data;
  },
  key: ["banner", "/"],
});

export const useNextEventsData = defineColadaLoader({
  async query() {
    const { data } = await supabase
      .from("events")
      .select("*")
      .order("event_date", { ascending: false })
      .limit(3);
    return data;
  },
  key: ["events", "/"],
});

export const useUrgentEvents = defineColadaLoader({
  async query() {
    const now = new Date().toISOString();
    const { data, error } = await supabase
      .from("events")
      .select(
        `
        id,
        name,
        slug,
        registration_closes,
        max_participants,
        registrations (id)
      `,
      )
      .gte("registration_closes", now)
      .order("registration_closes", { ascending: true })
      .limit(2);

    if (error) throw error;

    return (data || []).map((event) => ({
      ...event,
      registrations_count: event.registrations?.length || 0,
      remaining_slots:
        (event.max_participants || 0) - (event.registrations?.length || 0),
    }));
  },
  key: ["urgent-events"],
});

export const useTopRankings = defineColadaLoader({
  async query() {
    const { data, error } = await supabase
      .from("rankings")
      .select(
        `
        id,
        full_name,
        finish_time,
        event:events (name)
      `,
      )
      .order("created_at", { ascending: false }) // Sort by recent events first
      .order("position_general", { ascending: true }) // Then by top general position
      .limit(5);

    if (error) throw error;
    return data;
  },
  key: ["top-rankings"],
});

export const useEventBySlug = defineColadaLoader("/eventos/[slug]", {
  async query(to) {
    const slug = to.params.slug;
    const { data, error } = await supabase
      .from("events")
      .select(
        `
        *,
        event_schedule (*)
      `,
      )
      .eq("slug", slug)
      .single();
    if (error) throw new Error(error.message);
    return data;
  },
  key: (to) => ["events", to.params.slug],
});

export const useRegistrationBySlug = defineColadaLoader(
  "/registration/[slug]",
  {
    async query(to) {
      const slug = to.params.slug;
      const { data, error } = await supabase
        .from("events")
        .select(
          `
        *,
        event_schedule (*)
      `,
        )
        .eq("slug", slug)
        .single();
      if (error) throw new Error(error.message);
      return data;
    },
    key: (to) => ["registration", to.params.slug],
  },
);
