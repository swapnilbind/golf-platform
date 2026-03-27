import { createClient } from '@supabase/supabase-js'

const supabaseUrl = "https://xfznagemxgdnfovugyej.supabase.co"
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inhmem5hZ2VteGdkbmZvdnVneWVqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzQ2MjcyNjgsImV4cCI6MjA5MDIwMzI2OH0.HGUannyutewIgph3AwwBP69fgnGWBs5qNumY53RKsPo"

export const supabase = createClient(supabaseUrl, supabaseKey)
