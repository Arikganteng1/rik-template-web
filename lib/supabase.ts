import { createClient, type SupabaseClient } from "@supabase/supabase-js";

export interface TemplateItem {
  id: string | number;
  slug: string;
  title?: string | null;
  name?: string | null;
  description?: string | null;
  category?: string | null;
  app?: string | null;
  platform?: string | null;
  thumbnail_url?: string | null;
  preview_url?: string | null;
  image_url?: string | null;
  direct_url?: string | null;
  preset_url?: string | null;
  link_url?: string | null;
  download_url?: string | null;
  aspect_ratio?: "9:16" | "1:1" | "16:9" | string | null;
  created_at?: string | null;
}

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export const supabase: SupabaseClient | null =
  supabaseUrl && supabaseAnonKey
    ? createClient(supabaseUrl, supabaseAnonKey)
    : null;

export const isSupabaseConfigured = supabase !== null;
