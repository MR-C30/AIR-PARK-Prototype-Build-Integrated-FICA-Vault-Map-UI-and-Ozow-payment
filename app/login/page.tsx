"use client";

import { supabaseClient } from "@/lib/supabase-client";
import { Button } from "@/components/ui/button";
import { Car, Chrome } from "lucide-react";

export default function LoginPage() {
  const handleGoogleLogin = async () => {
    await supabaseClient.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}/auth/callback`,
      },
    });
  };

  return (
    <div className="min-h-screen bg-[#F5F5F7] flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-[400px] bg-white rounded-[32px] p-10 shadow-[0_20px_50px_rgba(0,0,0,0.04)] border border-gray-100 text-center">
        {/* Logo Motif */}
        <div className="w-20 h-20 bg-[#6B00C2] rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-lg shadow-purple-200">
          <Car size={40} className="text-[#FFD700]" />
        </div>

        <h1 className="text-3xl font-bold tracking-tight text-gray-900 mb-2">AirPark</h1>
        <p className="text-gray-500 mb-10">Secure parking, elevated.</p>

        <div className="space-y-4">
          <Button 
            onClick={handleGoogleLogin}
            className="w-full bg-white border-2 border-gray-100 text-gray-700 hover:bg-gray-50 h-14 rounded-2xl font-semibold flex items-center justify-center gap-3 transition-all"
          >
            <Chrome size={20} className="text-[#4285F4]" />
            Continue with Google
          </Button>

          <p className="text-xs text-gray-400 mt-6 px-4">
            By continuing, you agree to AirPark's Terms of Service and Privacy Policy.
          </p>
        </div>
      </div>
      
      {/* Visual background element */}
      <div className="fixed bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-purple-50 to-transparent -z-10" />
    </div>
  );
}