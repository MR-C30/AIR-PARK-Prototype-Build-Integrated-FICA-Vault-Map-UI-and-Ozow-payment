"use client";

import { useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { supabaseClient } from "@/lib/supabase-client";
import { authedFetch } from "@/lib/api-client";

export default function AuthCallbackPage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  useEffect(() => {
    async function complete() {
      const role = searchParams.get("role") === "host" ? "host" : "driver";
      const { data, error } = await supabaseClient.auth.getSession();
      if (error || !data.session) {
        router.replace("/auth");
        return;
      }

      await authedFetch("/api/profile", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ role })
      });
      router.replace(role === "host" ? "/dashboard/host" : "/dashboard/driver");
    }
    void complete();
  }, [router, searchParams]);

  return <main className="p-6 text-sm text-slate-600">Finalizing secure sign-in...</main>;
}
