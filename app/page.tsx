"use client";

import Link from "next/link";
import { useState } from "react";
import { supabaseClient } from "@/lib/supabase-client";
import { Button } from "@/components/ui/button";

export default function LandingPage() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function loginWithGoogle() {
    setLoading(true);
    setError("");
    const { error: authError } = await supabaseClient.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}/auth/callback?role=driver`
      }
    });
    if (authError) {
      setError(authError.message);
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-afro-pattern bg-[length:24px_24px]">
      <section className="airpark-gradient px-6 py-20 text-white">
        <div className="mx-auto max-w-5xl">
          <p className="mb-3 inline-block rounded-full bg-white/15 px-3 py-1 text-xs">
            Johannesburg premium parking network
          </p>
          <h1 className="text-4xl font-bold md:text-5xl">AirPark</h1>
          <p className="mt-4 max-w-2xl text-base text-violet-100 md:text-lg">
            The trusted way to book secure private parking across Johannesburg.
            Premium, reliable, and built for modern city mobility.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/dashboard">
              <Button variant="gold">Find Parking</Button>
            </Link>
            <Link href="/dashboard/host">
              <Button variant="outline" className="border-white text-white hover:bg-white/10">
                List your Driveway
              </Button>
            </Link>
            <Button
              type="button"
              className="bg-white text-airpark-purple hover:bg-slate-100"
              onClick={() => void loginWithGoogle()}
              disabled={loading}
            >
              {loading ? "Connecting..." : "Login with Google"}
            </Button>
          </div>

          {error ? <p className="mt-4 text-sm text-red-200">{error}</p> : null}
        </div>
      </section>
    </main>
  );
}
