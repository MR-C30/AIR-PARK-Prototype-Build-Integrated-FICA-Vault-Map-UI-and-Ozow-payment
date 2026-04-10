"use client";

import React, { useState } from 'react';

// --- SUB-COMPONENT: FICA SECURITY VAULT ---
function FicaModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-[#06020A]/95 backdrop-blur-2xl">
      <div className="bg-[#0D051A] border border-[#D4AF37]/40 w-full max-w-lg rounded-[2.5rem] overflow-hidden shadow-[0_0_80px_rgba(212,175,55,0.1)] animate-in fade-in zoom-in duration-500">
        <div className="p-10 border-b border-white/5 bg-gradient-to-br from-[#1A0B2E] to-transparent text-left">
          <h2 className="text-[#D4AF37] text-3xl font-black tracking-tighter italic uppercase">Identity Vault</h2>
          <p className="text-purple-400/60 text-[10px] uppercase font-bold tracking-[0.4em] mt-2">Level 4 Encryption Active</p>
        </div>
        <div className="p-10 space-y-6 text-left">
          <div className="space-y-2">
            <label className="block text-[10px] text-white/40 uppercase font-black tracking-widest">Select Credential</label>
            <select className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white focus:border-[#D4AF37] outline-none transition-all appearance-none cursor-pointer">
              <option value="sa_id" className="bg-[#0D051A]">South African ID</option>
              <option value="passport" className="bg-[#0D051A]">International Passport</option>
            </select>
          </div>
          <div className="space-y-2">
            <label className="block text-[10px] text-white/40 uppercase font-black tracking-widest">Document Number</label>
            <input type="text" placeholder="13-Digit ID Number" className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white focus:border-[#D4AF37] outline-none transition-all placeholder:text-white/10"/>
          </div>
          <div className="border-2 border-dashed border-[#D4AF37]/20 rounded-[2rem] p-8 text-center hover:bg-[#D4AF37]/5 transition-all cursor-pointer group">
            <span className="text-white/60 text-sm group-hover:text-[#D4AF37] transition-colors font-bold uppercase tracking-widest">Upload Secure Scan</span>
          </div>
        </div>
        <div className="p-10 bg-black/40 flex gap-4">
          <button onClick={onClose} className="flex-1 px-6 py-4 rounded-2xl border border-white/10 text-white/60 font-bold hover:bg-white/5 transition-all uppercase text-[10px] tracking-widest">Abort</button>
          <button onClick={() => { alert("🔐 VAULT SECURED: Driver Verification sequence initiated."); onClose(); }} className="flex-1 px-6 py-4 rounded-2xl bg-[#D4AF37] text-black font-black hover:shadow-[0_0_30px_rgba(212,175,55,0.3)] transition-all uppercase text-[10px] tracking-widest">Confirm Identity</button>
        </div>
      </div>
    </div>
  );
}

// --- MAIN DRIVER DASHBOARD ---
export default function DriverDashboard() {
  const [isFicaOpen, setIsFicaOpen] = useState(false);
  const [showSearch, setShowSearch] = useState(false);

  const parkingSpots = [
    { id: 1, name: "The Menlyn Vault", location: "Pretoria East", price: "R120", security: "ULTRA", spots: 4 },
    { id: 2, name: "Sandton Perimeter", location: "Sandton Central", price: "R180", security: "MAX", spots: 12 },
    { id: 3, name: "Brooklyn Secure", location: "Pretoria", price: "R95", security: "HIGH", spots: 8 },
  ];

  return (
    <main className="min-h-screen bg-[#06020A] text-white selection:bg-[#D4AF37]/30 overflow-x-hidden relative">
      <div className="fixed inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20 pointer-events-none"></div>
      
      <FicaModal isOpen={isFicaOpen} onClose={() => setIsFicaOpen(false)} />

      {/* HEADER */}
      <nav className="relative z-50 flex items-center justify-between px-10 py-8 border-b border-white/5 bg-[#06020A]/80 backdrop-blur-xl sticky top-0">
        <div className="flex items-center gap-6 cursor-pointer" onClick={() => setShowSearch(false)}>
          <div className="relative group">
            <div className="absolute inset-0 bg-[#D4AF37]/30 blur-2xl rounded-full group-hover:bg-[#D4AF37]/50 transition-all duration-700"></div>
            <img src="https://img.icons8.com/fluency/96/000000/luxury-vehicle.png" className="relative w-16 h-16 object-contain brightness-125" alt="Logo"/>
          </div>
          <div className="flex flex-col text-left">
            <h1 className="text-[#D4AF37] text-3xl font-black tracking-[0.4em] italic leading-none uppercase">Air Park</h1>
            <span className="text-[8px] text-purple-500 font-black tracking-[0.8em] uppercase mt-2 opacity-50">Driver Terminal v1.0</span>
          </div>
        </div>
        <button 
          onClick={() => setShowSearch(true)}
          className="bg-[#D4AF37] hover:scale-105 text-black font-black px-8 py-3 rounded-xl text-[10px] tracking-[0.2em] transition-all shadow-[0_0_40px_rgba(212,175,55,0.1)] active:scale-95 uppercase">
          Find Vault ⚡
        </button>
      </nav>

      <section className="relative z-10 max-w-7xl mx-auto p-10">
        {!showSearch ? (
          <div className="animate-in fade-in slide-in-from-bottom-8 duration-1000">
            <header className="mb-20 text-left">
              <span className="text-[#D4AF37] font-black tracking-[0.5em] text-[10px] uppercase">Secure Driver Perimeter</span>
              <h2 className="text-8xl font-black mb-6 tracking-tighter italic uppercase leading-none mt-4">
                Command <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 via-[#D4AF37] to-indigo-500">Center</span>
              </h2>
              <p className="text-white/40 text-xl max-w-xl font-medium leading-relaxed italic underline decoration-[#D4AF37]/30">Verified Driver Access Only</p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-20 text-left">
              {[
                { label: "Total Savings", val: "R 1,420", color: "text-white" },
                { label: "Security Tier", val: "Elite Gold", color: "text-[#D4AF37]" },
                { label: "Active Bookings", val: "0", color: "text-white" }
              ].map((stat, i) => (
                <div key={i} className="bg-[#0D051A] border border-white/5 p-12 rounded-[3rem] hover:border-[#D4AF37]/30 transition-all group">
                  <h3 className="text-purple-500 text-[10px] font-black uppercase tracking-[0.4em] mb-6 opacity-60">{stat.label}</h3>
                  <span className={`text-6xl font-black italic tracking-tighter ${stat.color}`}>{stat.val}</span>
                </div>
              ))}
            </div>

            <div className="bg-gradient-to-br from-[#120621] to-black border border-purple-500/20 p-16 rounded-[4rem] flex flex-col lg:flex-row items-center justify-between gap-10 relative overflow-hidden group">
               <div className="absolute inset-0 bg-[#D4AF37]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
               <div className="text-left relative z-10">
                <h3 className="text-4xl font-black mb-4 italic uppercase tracking-tight">FICA Required</h3>
                <p className="text-white/40 text-lg max-w-md font-medium">Complete your identity vault to access Tier 4 Ultra-Secure zones in Pretoria.</p>
              </div>
              <button onClick={() => setIsFicaOpen(true)} className="relative z-10 bg-white text-black font-black px-12 py-6 rounded-[2rem] hover:bg-[#D4AF37] transition-all transform hover:scale-105 tracking-[0.2em] text-[10px] shadow-2xl">VERIFY IDENTITY</button>
            </div>
          </div>
        ) : (
          <div className="animate-in fade-in slide-in-from-right-12 duration-700 text-left">
            <div className="flex justify-between items-end mb-16">
              <div>
                <span className="text-[#D4AF37] font-black tracking-[0.5em] text-[10px] uppercase">Available Perimeters</span>
                <h2 className="text-7xl font-black italic uppercase tracking-tighter mt-4">Safe <span className="text-[#D4AF37]">Zones</span></h2>
              </div>
              <button onClick={() => setShowSearch(false)} className="bg-white/5 hover:bg-white/10 px-8 py-3 rounded-full text-white/40 text-[10px] font-black uppercase tracking-widest transition-all">Exit Search</button>
            </div>

            <div className="space-y-8">
              {parkingSpots.map((spot) => (
                <div key={spot.id} className="bg-[#0D051A] border border-white/5 p-10 rounded-[3rem] flex flex-col md:flex-row justify-between items-center group hover:border-[#D4AF37]/40 hover:bg-[#120621] transition-all duration-500 w-full">
                  <div className="flex flex-col gap-1 text-left">
                    <div className="flex items-center gap-3">
                      <span className="px-3 py-1 bg-[#D4AF37]/10 text-[#D4AF37] text-[8px] font-black tracking-widest rounded-full uppercase">{spot.security} Security</span>
                      <span className="text-green-500 text-[8px] font-black tracking-widest uppercase animate-pulse">● Active</span>
                    </div>
                    <h3 className="text-4xl font-black mt-3 uppercase italic tracking-tighter">{spot.name}</h3>
                    <p className="text-white/20 text-xs uppercase font-bold tracking-[0.3em]">{spot.location}</p>
                  </div>
                  <div className="flex items-center gap-16 mt-8 md:mt-0">
                    <div className="text-right">
                      <p className="text-[10px] text-white/20 font-black uppercase tracking-widest mb-1">Per Day</p>
                      <p className="text-4xl font-black tracking-tighter">{spot.price}</p>
                    </div>
                    <button className="bg-white text-black font-black px-10 py-5 rounded-[1.5rem] hover:bg-[#D4AF37] transition-all shadow-xl text-[10px] tracking-widest uppercase">Book Spot</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>
    </main>
  );
}