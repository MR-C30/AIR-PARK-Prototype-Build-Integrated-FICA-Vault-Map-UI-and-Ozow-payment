"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { supabaseClient } from "@/lib/supabase-client";
import { authedFetch } from "@/lib/api-client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";

export default function AuthPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<"host" | "driver">("driver");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const router = useRouter();

  async function handleAuth(mode: "signin" | "signup") {
    setLoading(true);
    setMessage("");

    try {
      const result =
        mode === "signup"
          ? await supabaseClient.auth.signUp({ email, password })
          : await supabaseClient.auth.signInWithPassword({ email, password });
      if (result.error) throw result.error;
      if (mode === "signin") {
        await authedFetch("/api/profile", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ role })
        });
        router.push(role === "host" ? "/dashboard/host" : "/dashboard/driver");
      } else {
        setMessage("Account created. Check your email verification link, then sign in.");
      }
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Unexpected auth error.");
    } finally {
      setLoading(false);
    }
  }

  async function handleGoogleSignIn() {
    setLoading(true);
    setMessage("");
    const { error } = await supabaseClient.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}/auth/callback?role=${role}`
      }
    });
    if (error) {
      setLoading(false);
      setMessage(error.message);
    }
  }

  return (
    <main className="mx-auto min-h-screen max-w-md p-6">
      <Card className="mt-12 p-6">
        <h1 className="text-2xl font-bold text-airpark-purple">Welcome to AirPark</h1>
        <p className="mt-2 text-sm text-slate-600">Sign in or create your account.</p>
        <div className="mt-6 space-y-3">
          <select
            value={role}
            onChange={(e) => setRole(e.target.value as "host" | "driver")}
            className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
          >
            <option value="driver">I am a driver</option>
            <option value="host">I am a host</option>
          </select>
          <Input value={email} onChange={(e) => setEmail(e.target.value)} type="email" required placeholder="Email" />
          <Input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            type="password"
            required
            placeholder="Password"
          />
          <div className="flex gap-2">
            <Button disabled={loading} type="button" className="flex-1" onClick={() => void handleAuth("signin")}>
              Sign In
            </Button>
            <Button
              disabled={loading}
              type="button"
              variant="gold"
              className="flex-1"
              onClick={() => void handleAuth("signup")}
            >
              Sign Up
            </Button>
          </div>
          <Button disabled={loading} type="button" variant="outline" className="w-full" onClick={() => void handleGoogleSignIn()}>
            Continue with Google
          </Button>
        </div>
        {message ? <p className="mt-4 text-sm text-slate-600">{message}</p> : null}
      </Card>
    </main>
  );
}
