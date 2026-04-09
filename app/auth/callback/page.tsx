"use client";

import { useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { supabaseClient } from "@/lib/supabase-client";

export default function AuthCallback() {
  const router = useRouter();
  const searchParams = useSearchParams();

  useEffect(() => {
    const handleAuth = async () => {
      const { data, error } = await supabaseClient.auth.getSession();
      const role = searchParams.get("role") || "driver";
      
      // If we have a session, send them to the dashboard
      if (data?.session) {
        router.push("/dashboard");
      } else {
        router.push("/");
      }
    };
    handleAuth();
  }, [router, searchParams]);

  return (
    <div className="h-screen flex items-center justify-center bg-[#FBFBFD]">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#6B00C2] mx-auto mb-4"></div>
        <p className="text-gray-500 font-medium">Finalizing your secure entry...</p>
      </div>
    </div>
  );
}