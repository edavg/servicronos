import type { Database } from "database.types";

export type Banner = Partial<Database["public"]["Tables"]["banners"]["Row"]>;

export type Event = Partial<Database["public"]["Tables"]["events"]["Row"]>;

export type Profile = Partial<Database["public"]["Tables"]["profiles"]["Row"]>;

export type EmergencyContact = Partial<
  Database["public"]["Tables"]["emergency_contacts"]["Row"]
>;
