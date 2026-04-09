"use client";

import React from 'react';
import { Button } from '@/components/ui/button';
import { Car, Shield, Zap, Bell, ArrowUpRight, Plus } from 'lucide-react';
import Link from 'next/link';

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-[#0A0015] text-white selection:bg-[#6A0DAD] overflow-hidden">
      {/* Background Lighting Flares */}
      <div className="bg-flare top-[-10%] right-[-10%]" />
      <div className="bg-flare bottom-[-20%] left-[-10%] opacity-50" />

      {/* Nav */}
      <nav className="glass sticky top-0 z-50 px-6 py-4 flex justify-between items-center border-b border-white/5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-[#6A0DAD] rounded-xl flex items-center justify-center glow-purple">
            <Car size={22} className="text-[#FFD700]" />
          </div>
          <span className="font-black text-xl tracking-tighter italic">AIRPARK</span>
        </div>
        <div className="flex items-center gap-6">
          <Bell size={20} className="text-silver hover:text-white cursor-pointer transition-colors" />
          <div className="w-10 h-10 rounded-full border-2 border-[#D4AF37] bg-gray-800" />
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-6 py-12">
        {/* Hero Section */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div>
            <h1 className="text-5xl font-black tracking-tighter mb-4 uppercase">
              Command <span className="text-[#6A0DAD]">Center</span>
            </h1>
            <p className="text-silver text-lg max-w-md font-medium opacity-80">
              Welcome back, Chief. Your secure perimeter is active and monitored.
            </p>
          </div>
          <Link href="/search">
            <Button className="bg-[#FFD700] text-black hover:bg-[#e6c332] rounded-2xl px-8 py-7 text-lg font-black transition-all hover:scale-105 shadow-[0_0_20px_rgba(255,215,0,0.3)]">
              FIND SECURE PARKING <Zap size={20} className="ml-2 fill-black" />
            </Button>
          </Link>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <StatCard label="Total Savings" value="R 1,420" sub="vs last month" />
          <StatCard label="Security Tier" value="Elite Gold" sub="Verified Status" isGold />
          <StatCard label="Active Bookings" value="0" sub="Ready to roll" />
        </div>

        {/* Main Content Area */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Empty State / Recent Activity */}
          <div className="lg:col-span-2 glass rounded-[40px] p-12 flex flex-col items-center justify-center text-center border-white/10 relative overflow-hidden">
             <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-[#6A0DAD] to-transparent opacity-50" />
             <div className="w-24 h-24 bg-white/5 rounded-full flex items-center justify-center mb-6 border border-white/10">
                <Shield size={40} className="text-[#6A0DAD] opacity-50" />
             </div>
             <h2 className="text-2xl font-bold mb-2">No Active Threats or Bookings</h2>
             <p className="text-silver max-w-xs mb-8 opacity-60">Your parking history is clean. Ready to secure your next destination?</p>
             <button className="flex items-center gap-2 text-[#D4AF37] font-bold hover:underline uppercase tracking-widest text-sm">
                View History <ArrowUpRight size={16} />
             </button>
          </div>

          {/* Quick Actions */}
          <div className="space-y-4">
             <h3 className="text-xs font-black uppercase tracking-[0.3em] text-[#6A0DAD] ml-2">Quick Access</h3>
             <ActionItem icon={<Plus />} label="Host a Spot" desc="Earn while you sleep" />
             <ActionItem icon={<Shield />} label="Insurance" desc="Coverage & Policy" />
             <ActionItem icon={<Bell />} label="Alerts" desc="Event surroundings" />
          </div>
        </div>
      </main>
    </div>
  );
}

function StatCard({ label, value, sub, isGold = false }: any) {
  return (
    <div className="glass rounded-[32px] p-8 border-white/5 group hover:border-[#6A0DAD]/30 transition-all">
      <p className="text-silver text-xs font-bold uppercase tracking-widest mb-4 opacity-50">{label}</p>
      <p className={`text-4xl font-black tracking-tighter ${isGold ? 'text-[#FFD700]' : 'text-white'}`}>{value}</p>
      <p className="text-white/30 text-xs mt-2 font-medium">{sub}</p>
    </div>
  );
}

function ActionItem({ icon, label, desc }: any) {
  return (
    <div className="glass p-5 rounded-[24px] flex items-center gap-4 hover:bg-white/10 transition-all cursor-pointer border-white/5 group">
      <div className="w-12 h-12 bg-[#6A0DAD]/20 rounded-xl flex items-center justify-center text-[#6A0DAD] group-hover:bg-[#6A0DAD] group-hover:text-white transition-all">
        {icon}
      </div>
      <div>
        <p className="font-bold text-white">{label}</p>
        <p className="text-silver text-xs opacity-50">{desc}</p>
      </div>
    </div>
  );
}