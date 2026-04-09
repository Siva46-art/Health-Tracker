import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || "https://placeholder-url.supabase.co"
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY || "placeholder-key"

if (supabaseUrl.includes('placeholder-url')) {
  console.warn('⚠️ Supabase credentials not found. Please check your .env file.')
}

export const supabase = createClient(supabaseUrl, supabaseKey)
