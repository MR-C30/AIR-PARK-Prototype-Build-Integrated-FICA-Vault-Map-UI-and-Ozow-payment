"use client";

import { supabaseClient } from "@/lib/supabase-client";

export async function authedFetch(input: RequestInfo | URL, init?: RequestInit) {
  const {
    data: { session }
  } = await supabaseClient.auth.getSession();

  return fetch(input, {
    ...init,
    headers: {
      ...(init?.headers || {}),
      ...(session?.access_token ? { Authorization: `Bearer ${session.access_token}` } : {})
    }
  });
}
