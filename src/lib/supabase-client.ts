"use client";

import { createClient } from "@supabase/supabase-js";
import { readClientEnv } from "@/lib/env";

const env = readClientEnv();

export const supabaseClient = createClient(env.supabaseUrl, env.supabaseAnonKey);
