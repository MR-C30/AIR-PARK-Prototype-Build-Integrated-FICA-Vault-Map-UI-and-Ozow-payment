"use client";

import { createClient } from "@supabase/supabase-js";

// Hard-coded keys for the demo to bypass environment variable glitches
const supabaseUrl = "https://ewbofqyxurrtbmmfkpst.supabase.co";
const supabaseAnonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImV3Ym9mcXl4dXJydGJtbWZrcHN0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzU2NjY0ODksImV4cCI6MjA5MTI0MjQ4OX0.ltE45iY14WyJzhXwzwbXuuRuOPBSiIL7H7JqGF2bcqE";

export const supabaseClient = createClient(supabaseUrl, supabaseAnonKey);