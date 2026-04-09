"use client";

import React from 'react';
import { Button } from '@/components/ui/button';
import { 
  Car, 
  Shield, 
  Zap, 
  Bell, 
  ArrowUpRight, 
  Plus, 
  Activity,
  User,
  LogOut
} from 'lucide-react';
import Link from 'next/link';

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-[#0A0015] text-white selection:bg-[#6A0DAD] overflow-hidden relative">
      {/* Background Lighting Flares - These create the 'Curoky' look */}
      <div className="fixed top-[-10%] right-[-10%] w-[60vw] h-[60vw] bg-[#6A0DAD]/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="fixed bottom-[-20%] left-[-10%] w-[50vw] h-[50vw] bg-[#6A0DAD]/10 rounded-full blur-[100px] pointer-events-none opacity-50" />

      {/* Navigation - Glassmorphism style */}
      <nav className="sticky top-0 z-50 px-8 py-5 flex justify-between items-center border-b border-white/5 bg-black/20 backdrop-blur-xl">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-[#6A0DAD] rounded-2xl flex items-center justify-center shadow-[0_0_30px_-5px_rgba(106,13,173,0.8)] border border-white/10">
            <Car size={26} className="text-[#FFD700]" />
          </div>
          <div className="flex flex-col">
            <span className="font-black text-2xl tracking-tighter italic leading-none">AIRPARK</span>
            <span className="text-[10px] text-[#FFD700] font-bold tracking-[0.2em] uppercase opacity-80">Premium Secure</span>
          </div>
        </div>
        
        <div className="flex items-center gap-8">
          <div className="hidden md:flex gap-6 text-sm font-bold text-silver uppercase tracking-widest">
            <Link href="/search" className="hover:text-white transition-colors">Find Parking</Link>
            <Link href="/host" className="hover:text-white transition-colors">Host Spot</Link>
          </div>
          <div className="flex items-center gap-4 border-l border-white/10 pl-8">
            <Bell size={20} className="text-silver hover:text-[#FFD700] cursor-pointer transition-colors" />
            <div className="w-10 h-10 rounded-full border-2 border-[#D4AF37] bg-gray-900 overflow-hidden shadow-[0_0_15px_rgba(212,175,55,0.2)]">
                <div className="w-full h-full bg-gradient-to-br from-gray-700 to-black flex items-center justify-center">
                    <User size={20} className="text-silver" />
                </div>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-8 py-16">
        {/* Hero Section */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-16 gap-8">
          <div className="relative">
            <div className="absolute -left-4 top-0 w-1 h-20 bg-[#6A0DAD] rounded-full blur-sm" />
            <h1 className="text-6xl md:text-7xl font-black tracking-tighter mb-4 leading-none uppercase">
              COMMAND <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#6A0DAD] to-[#A349E5]">CENTER</span>
            </h1>
            <p className="text-silver text-xl max-w-md font-medium opacity-70 leading-relaxed">
              Monitoring your secure assets. <br /> All systems are currently <span className="text-green-400 font-bold">Optimal</span>.
            </p>
          </div>
          
          <Link href="/search">
            <Button className="bg-[#FFD700] text-black hover:bg-white rounded-2xl px-10 py-8 text-xl font-black transition-all hover:scale-[1.03] shadow-[0_10px_40px_-10px_rgba(255,215,0,0.5)] border-b-4 border-black/10 active:border-b-0 uppercase italic tracking-tight">
              SECURE A SPOT <Zap size={22} className="ml-3 fill-black" />
            </Button>
          </Link>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          <StatCard label="Total Savings" value="R 1,420" sub="+12% vs last month" icon={<Activity size={16}/>} />
          <StatCard label="Security Tier" value="Elite Gold" sub="Verified 2026 Status" icon={<Shield size={16}/>} isGold />
          <StatCard label="Active Sessions" value="00" sub="System Standby" icon={<Zap size={16}/>} />
        </div>

        {/* Main Content Area */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Recent Activity Card */}
          <div className="lg:col-span-8 group bg-white/[0.02] backdrop-blur-md rounded-[48px] p-12 border border-white/5 relative overflow-hidden transition-all hover:bg-white/[0.04]">
             {/* Glow effect inside card */}
             <div className="absolute -top-24 -right-24 w-64 h-64 bg-[#6A0DAD]/10 rounded-full blur-[80px] group-hover:bg-[#6A0DAD]/20 transition-all" />
             
             <div className="flex justify-between items-start mb-12">
                <h2 className="text-3xl font-black tracking-tighter uppercase italic">Mission Log</h2>
                <div className="px-4 py-2 bg-white/5 rounded-full border border-white/10">
                    <span className="text-xs font-bold text-silver uppercase tracking-widest">Live Updates</span>
                </div>
             </div>

             <div className="flex flex-col items-center justify-center text-center py-10">
                <div className="w-28 h-28 bg-[#6A0DAD]/10 rounded-full flex items-center justify-center mb-8 border border-[#6A0DAD]/20 animate-pulse">
                   <Shield size={48} className="text-[#6A0DAD]" />
                </div>
                <h3 className="text-2xl font-bold mb-3 tracking-tight text-white/90">Zero Active Threats Found</h3>
                <p className="text-silver max-w-sm mb-10 opacity-60 leading-relaxed font-medium">
                    Your current perimeter is clear. Your parking history will populate here once missions are completed.
                </p>
                <button className="flex items-center gap-3 text-[#D4AF37] font-black hover:text-white transition-all uppercase tracking-[0.2em] text-xs">
                   Retrieve Archives <ArrowUpRight size={18} />
                </button>
             </div>
          </div>

          {/* Quick Actions Panel */}
          <div className="lg:col-span-4 flex flex-col gap-4">
             <h3 className="text-xs font-black uppercase tracking-[0.4em] text-[#6A0DAD] mb-2 px-4">Direct Actions</h3>
             <ActionItem icon={<Plus size={24}/>} label="Host Parking" desc="Generate Passive Revenue" />
             <ActionItem icon={<Shield size={24}/>} label="Security Check" desc="Verify New Property" />
             <ActionItem icon={<LogOut size={24}/>} label="Sign Out" desc="Secure Terminal" />
          </div>

        </div>
      </main>
    </div>
  );
}

function StatCard({ label, value, sub, icon, isGold = false }: any) {
  return (
    <div className="bg-white/[0.03] backdrop-blur-md rounded-[32px] p-8 border border-white/5 hover:border-[#6A0DAD]/30 transition-all group relative overflow-hidden">
      <div className={`absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-30 transition-opacity ${isGold ? 'text-[#FFD700]' : 'text-[#6A0DAD]'}`}>
        {icon}
      </div>
      <p className="text-silver text-xs font-bold uppercase tracking-[0.25em] mb-4 opacity-40">{label}</p>
      <p className={`text-5xl font-black tracking-tighter mb-2 ${isGold ? 'text-transparent bg-clip-text bg-gradient-to-r from-[#FFD700] to-[#FFB800]' : 'text-white'}`}>{value}</p>
      <div className="flex items-center gap-2">
        <div className={`w-1.5 h-1.5 rounded-full ${isGold ? 'bg-[#FFD700]' : 'bg-[#6A0DAD]'}`} />
        <p className="text-white/30 text-xs font-bold uppercase tracking-widest">{sub}</p>
      </div>
    </div>
  );
}

function ActionItem({ icon, label, desc }: any) {
  return (
    <div className="group bg-white/[0.02] hover:bg-[#6A0DAD]/10 p-6 rounded-[32px] border border-white/5 hover:border-[#6A0DAD]/40 flex items-center gap-5 transition-all cursor-pointer">
      <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center text-silver group-hover:text-[#FFD700] group-hover:bg-[#6A0DAD]/20 transition-all border border-white/5">
        {icon}
      </div>
      <div className="flex-1">
        <p className="font-black text-lg text-white uppercase tracking-tight leading-none mb-1">{label}</p>
        <p className="text-silver text-[10px] font-bold uppercase tracking-widest opacity-40">{desc}</p>
      </div>
    </div>
  );
}