export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.1"
  }
  public: {
    Tables: {
      banners: {
        Row: {
          created_at: string | null
          cta_text: string | null
          cta_url: string | null
          display_order: number | null
          event_id: string | null
          id: string
          image_url: string
          is_active: boolean | null
          subtitle: string | null
          title: string
        }
        Insert: {
          created_at?: string | null
          cta_text?: string | null
          cta_url?: string | null
          display_order?: number | null
          event_id?: string | null
          id?: string
          image_url: string
          is_active?: boolean | null
          subtitle?: string | null
          title: string
        }
        Update: {
          created_at?: string | null
          cta_text?: string | null
          cta_url?: string | null
          display_order?: number | null
          event_id?: string | null
          id?: string
          image_url?: string
          is_active?: boolean | null
          subtitle?: string | null
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "banners_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
        ]
      }
      emergency_contacts: {
        Row: {
          country_code: string | null
          created_at: string | null
          full_name: string
          id: string
          phone: string
          relationship: string
          user_id: string | null
        }
        Insert: {
          country_code?: string | null
          created_at?: string | null
          full_name: string
          id?: string
          phone: string
          relationship: string
          user_id?: string | null
        }
        Update: {
          country_code?: string | null
          created_at?: string | null
          full_name?: string
          id?: string
          phone?: string
          relationship?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "emergency_contacts_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      event_categories: {
        Row: {
          cost: number | null
          created_at: string | null
          event_id: string | null
          gender: string | null
          id: string
          max_age: number | null
          max_slots: number | null
          min_age: number | null
          name: string
        }
        Insert: {
          cost?: number | null
          created_at?: string | null
          event_id?: string | null
          gender?: string | null
          id?: string
          max_age?: number | null
          max_slots?: number | null
          min_age?: number | null
          name: string
        }
        Update: {
          cost?: number | null
          created_at?: string | null
          event_id?: string | null
          gender?: string | null
          id?: string
          max_age?: number | null
          max_slots?: number | null
          min_age?: number | null
          name?: string
        }
        Relationships: [
          {
            foreignKeyName: "event_categories_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
        ]
      }
      event_schedule: {
        Row: {
          category: string | null
          created_at: string | null
          end_time: string | null
          event_id: string
          id: string
          name: string
          place: string
          start_time: string
          type: string
        }
        Insert: {
          category?: string | null
          created_at?: string | null
          end_time?: string | null
          event_id: string
          id?: string
          name: string
          place: string
          start_time: string
          type: string
        }
        Update: {
          category?: string | null
          created_at?: string | null
          end_time?: string | null
          event_id?: string
          id?: string
          name?: string
          place?: string
          start_time?: string
          type?: string
        }
        Relationships: [
          {
            foreignKeyName: "event_schedule_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
        ]
      }
      events: {
        Row: {
          banner_url: string | null
          city: string
          cost: number | null
          country: string | null
          created_at: string | null
          currency: string | null
          description: string | null
          difficulty: string | null
          distance_km: number
          event_date: string
          gallery: Json | null
          id: string
          is_featured: boolean | null
          location: string
          max_participants: number | null
          name: string
          organizer_id: string | null
          organizer_logo: string | null
          organizer_name: string | null
          race_type: string | null
          ramp: string | null
          registration_closes: string
          registration_opens: string | null
          slug: string
          start_time: string
          status: string | null
          terrain_type: string | null
          thumbnail_url: string | null
          updated_at: string | null
        }
        Insert: {
          banner_url?: string | null
          city: string
          cost?: number | null
          country?: string | null
          created_at?: string | null
          currency?: string | null
          description?: string | null
          difficulty?: string | null
          distance_km: number
          event_date: string
          gallery?: Json | null
          id?: string
          is_featured?: boolean | null
          location: string
          max_participants?: number | null
          name: string
          organizer_id?: string | null
          organizer_logo?: string | null
          organizer_name?: string | null
          race_type?: string | null
          ramp?: string | null
          registration_closes: string
          registration_opens?: string | null
          slug: string
          start_time: string
          status?: string | null
          terrain_type?: string | null
          thumbnail_url?: string | null
          updated_at?: string | null
        }
        Update: {
          banner_url?: string | null
          city?: string
          cost?: number | null
          country?: string | null
          created_at?: string | null
          currency?: string | null
          description?: string | null
          difficulty?: string | null
          distance_km?: number
          event_date?: string
          gallery?: Json | null
          id?: string
          is_featured?: boolean | null
          location?: string
          max_participants?: number | null
          name?: string
          organizer_id?: string | null
          organizer_logo?: string | null
          organizer_name?: string | null
          race_type?: string | null
          ramp?: string | null
          registration_closes?: string
          registration_opens?: string | null
          slug?: string
          start_time?: string
          status?: string | null
          terrain_type?: string | null
          thumbnail_url?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "events_organizer_id_fkey"
            columns: ["organizer_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          avatar_url: string | null
          birth_date: string | null
          cedula: string | null
          city: string | null
          country: string | null
          created_at: string | null
          full_name: string | null
          gender: string | null
          id: string
          nationality: string | null
          phone: string | null
          razon_social: string | null
          role: string | null
          ruc: string | null
          total_km: number | null
          total_podios: number | null
          total_races: number | null
          updated_at: string | null
        }
        Insert: {
          avatar_url?: string | null
          birth_date?: string | null
          cedula?: string | null
          city?: string | null
          country?: string | null
          created_at?: string | null
          full_name?: string | null
          gender?: string | null
          id: string
          nationality?: string | null
          phone?: string | null
          razon_social?: string | null
          role?: string | null
          ruc?: string | null
          total_km?: number | null
          total_podios?: number | null
          total_races?: number | null
          updated_at?: string | null
        }
        Update: {
          avatar_url?: string | null
          birth_date?: string | null
          cedula?: string | null
          city?: string | null
          country?: string | null
          created_at?: string | null
          full_name?: string | null
          gender?: string | null
          id?: string
          nationality?: string | null
          phone?: string | null
          razon_social?: string | null
          role?: string | null
          ruc?: string | null
          total_km?: number | null
          total_podios?: number | null
          total_races?: number | null
          updated_at?: string | null
        }
        Relationships: []
      }
      rankings: {
        Row: {
          age: number | null
          category_name: string | null
          created_at: string | null
          event_id: string | null
          finish_time: string
          full_name: string
          gender: string | null
          id: string
          pace: string | null
          position_category: number | null
          position_general: number | null
          registration_id: string | null
          user_id: string | null
        }
        Insert: {
          age?: number | null
          category_name?: string | null
          created_at?: string | null
          event_id?: string | null
          finish_time: string
          full_name: string
          gender?: string | null
          id?: string
          pace?: string | null
          position_category?: number | null
          position_general?: number | null
          registration_id?: string | null
          user_id?: string | null
        }
        Update: {
          age?: number | null
          category_name?: string | null
          created_at?: string | null
          event_id?: string | null
          finish_time?: string
          full_name?: string
          gender?: string | null
          id?: string
          pace?: string | null
          position_category?: number | null
          position_general?: number | null
          registration_id?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "rankings_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "rankings_registration_id_fkey"
            columns: ["registration_id"]
            isOneToOne: false
            referencedRelation: "registrations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "rankings_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      registrations: {
        Row: {
          amount_paid: number | null
          bib_number: number | null
          birth_date: string
          category_id: string | null
          cedula: string
          city: string | null
          created_at: string | null
          email: string
          event_id: string | null
          finish_time: string | null
          full_name: string
          gender: string
          id: string
          medical_conditions: string | null
          nationality: string | null
          pace: string | null
          paid_at: string | null
          payment_method: string | null
          payment_reference: string | null
          phone: string
          position_category: number | null
          position_general: number | null
          qr_code: string | null
          razon_social: string | null
          ruc: string | null
          status: string | null
          team_members: Json | null
          team_name: string | null
          tshirt_size: string | null
          updated_at: string | null
          user_id: string | null
          wants_invoice: boolean | null
        }
        Insert: {
          amount_paid?: number | null
          bib_number?: number | null
          birth_date: string
          category_id?: string | null
          cedula: string
          city?: string | null
          created_at?: string | null
          email: string
          event_id?: string | null
          finish_time?: string | null
          full_name: string
          gender: string
          id?: string
          medical_conditions?: string | null
          nationality?: string | null
          pace?: string | null
          paid_at?: string | null
          payment_method?: string | null
          payment_reference?: string | null
          phone: string
          position_category?: number | null
          position_general?: number | null
          qr_code?: string | null
          razon_social?: string | null
          ruc?: string | null
          status?: string | null
          team_members?: Json | null
          team_name?: string | null
          tshirt_size?: string | null
          updated_at?: string | null
          user_id?: string | null
          wants_invoice?: boolean | null
        }
        Update: {
          amount_paid?: number | null
          bib_number?: number | null
          birth_date?: string
          category_id?: string | null
          cedula?: string
          city?: string | null
          created_at?: string | null
          email?: string
          event_id?: string | null
          finish_time?: string | null
          full_name?: string
          gender?: string
          id?: string
          medical_conditions?: string | null
          nationality?: string | null
          pace?: string | null
          paid_at?: string | null
          payment_method?: string | null
          payment_reference?: string | null
          phone?: string
          position_category?: number | null
          position_general?: number | null
          qr_code?: string | null
          razon_social?: string | null
          ruc?: string | null
          status?: string | null
          team_members?: Json | null
          team_name?: string | null
          tshirt_size?: string | null
          updated_at?: string | null
          user_id?: string | null
          wants_invoice?: boolean | null
        }
        Relationships: [
          {
            foreignKeyName: "registrations_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "event_categories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "registrations_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "registrations_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      team_members: {
        Row: {
          id: string
          joined_at: string | null
          role: string | null
          team_id: string | null
          user_id: string | null
        }
        Insert: {
          id?: string
          joined_at?: string | null
          role?: string | null
          team_id?: string | null
          user_id?: string | null
        }
        Update: {
          id?: string
          joined_at?: string | null
          role?: string | null
          team_id?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "team_members_team_id_fkey"
            columns: ["team_id"]
            isOneToOne: false
            referencedRelation: "teams"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "team_members_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      teams: {
        Row: {
          created_at: string | null
          description: string | null
          id: string
          is_active: boolean | null
          join_code: string | null
          logo_url: string | null
          name: string
          owner_id: string | null
          primary_color: string | null
          slug: string
          updated_at: string | null
        }
        Insert: {
          created_at?: string | null
          description?: string | null
          id?: string
          is_active?: boolean | null
          join_code?: string | null
          logo_url?: string | null
          name: string
          owner_id?: string | null
          primary_color?: string | null
          slug: string
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          description?: string | null
          id?: string
          is_active?: boolean | null
          join_code?: string | null
          logo_url?: string | null
          name?: string
          owner_id?: string | null
          primary_color?: string | null
          slug?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "teams_owner_id_fkey"
            columns: ["owner_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      get_my_role: { Args: never; Returns: string }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
