import { createClient, type SupabaseClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined

export const supabaseEnabled = Boolean(url && anonKey)

// Table shapes this app expects (see START_HERE_9_TABLES.md):
// profiles, projects, parcels, landowners, acquisition_cases,
// compensation, grievances, field_tasks, approvals
export const supabase: SupabaseClient | null = supabaseEnabled
  ? createClient(url as string, anonKey as string)
  : null
