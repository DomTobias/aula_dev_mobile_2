import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://mvoonxohkzuvmiipsnxf.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im12b29ueG9oa3p1dm1paXBzbnhmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTkyNzMwMjYsImV4cCI6MjA3NDg0OTAyNn0._uNUIxhdeKEhpP9_QREC5VeFYvo3nrn6cG8hSOfzMDE' // copie de Project Settings > API > anon public
export const supabase = createClient(supabaseUrl, supabaseKey)
