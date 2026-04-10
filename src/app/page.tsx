"use client";
import { redirect } from 'next/navigation';
import { useEffect } from 'react';

export default function RootPage() {
  useEffect(() => {
    // This forces the browser to go to the dashboard immediately
    redirect('/dashboard');
  }, []);

  return (
    <div className="min-h-screen bg-[#06020A] flex items-center justify-center">
      <div className="animate-pulse text-[#D4AF37] font-black tracking-[0.5em] uppercase text-xs">
        Establishing Secure Connection...
      </div>
    </div>
  );
}