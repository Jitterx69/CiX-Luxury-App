import { createClient } from '@supabase/supabase-js';

// HARDCODE your actual Supabase project URL and anon key here:
const supabaseUrl = 'https://zuisfhonhljsdaoxodac.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inp1aXNmaG9uaGxqc2Rhb3hvZGFjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTIzMzM1MjUsImV4cCI6MjA2NzkwOTUyNX0.KKvz6Na3wF8kYDtUS1VA0uPZlrxbg3YWR3P0NdrxPaI';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);