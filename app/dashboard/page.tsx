"use client";

import React, { useState } from 'react';

// --- 1. THE FICA VAULT (The Identity Screen) ---
function FicaModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-[#06020A]/98 backdrop-blur-3xl">
      <div className="bg-[#0D051A] border-2 border-[#D4AF37] w-full max-w-md rounded-[3rem] overflow-hidden shadow-[0_0_100px_rgba(212,175,55,0.2)] animate-in zoom-in duration-300">
        <div className="p-8 border-b border-white/5 bg-gradient-to-r from-[#1A0B2E] to-transparent text-left">
          <h2 className="text-[#D4AF37] text-2xl font-black italic uppercase tracking-tighter">Identity Vault</h2>
          <p className="text-purple-400/50 text-[9px] uppercase font-bold tracking-[0.3em] mt-1">FICA Verification Required</p>
        </div>
        <div className="p-8 space-y-5 text-left">
          <div className="space-y-1">
            <label className="text-[10px] text-white/30 uppercase font-black tracking-widest">Document Type</label>
            <select className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-[#D4AF37]">
              <option>South African ID</option>
              <option>Driver's License</option>
            </select>
          </div>
          <div className="space-y-1">
            <label className="text-[10px] text-white/30 uppercase font-black tracking-widest">ID Number</label>
            <input type="text" placeholder="Enter 13-digit ID" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-[#D4AF37]"/>
          </div>
          <div className="border-2 border-dashed border-[#D4AF37]/20 rounded-2xl p-6 text-center bg-[#D4AF37]/5">
            <span className="text-[#D4AF37] text-xs font-bold uppercase">Upload Photo of ID</span>
          </div>
        </div>
        <div className="p-8 bg-black/40 flex gap-3">
          <button onClick={onClose} className="flex-1 py-4 text-white/40 font-bold text-[10px] uppercase tracking-widest">Cancel</button>
          <button onClick={() => { alert("Verification Started"); onClose(); }} className="flex-1 py-4 bg-[#D4AF37] text-black font-black rounded-xl text-[10px] uppercase tracking-widest">Verify Now</button>
        </div>
      </div>
    </div>
  );
}

// --- 2. THE MAP VIEW (The "Find Parking" Screen) ---
function MapView({ onBack }: { onBack: () => void }) {
  return (
    <div className="animate-in fade-in slide-in-from-right-10 duration-500">
      <div className="flex justify-between items-end mb-10 text-left">
        <div>
          <span className="text-[#D4AF37] font-black tracking-[0.4em] text-[10px] uppercase">Pretoria Central</span>
          <h2 className="text-6xl font-black italic uppercase tracking-tighter mt-2 text-white">Safe <span className="text-[#D4AF37]">Zones</span></h2>
        </div>
        <button onClick={onBack} className="bg-white/5 border border-white/10 px-6 py-3 rounded-full text-white/40 text-[10px] font-black uppercase tracking-widest hover:text-white transition-all">Back to Console</button>
      </div>
      
      {/* MOCK MAP GRID */}
      <div className="grid grid-cols-1 gap-4">
        {[
          { name: "Menlyn Vault A1", status: "Secure", price: "R120", color: "border-green-500/30" },
          { name: "Brooklyn High-Security", status: "Limited", price: "R150", color: "border-orange-500/30" },
          { name: "Hatfield Secure Hub", status: "Full", price: "R90", color: "border-red-500/30" }
        ].map((spot, i) => (
          <div key={i} className={`bg-[#0D051A] border-l-4 ${spot.color} p-8 rounded-2xl flex justify-between items-center group hover:bg-[#160B25] transition-all cursor-pointer`}>
            <div className="text-left">
              <h4 className="text-xl font-black text-white uppercase italic tracking-tighter">{spot.name}</h4>
              <p className="text-[#D4AF37] text-[10px] font-bold tracking-widest uppercase">{spot.status} • {spot.price}/day</p>
            </div>
            <button className="bg-white text-black font-black px-6 py-3 rounded-lg text-[10px] uppercase tracking-widest hover:bg-[#D4AF37]">Secure</button>
          </div>
        ))}
      </div>
    </div>
  );
}

// --- 3. MAIN COMMAND CENTER ---
export default function Dashboard() {
  const [view, setView] = useState<'home' | 'map'>('home');
  const [isFicaOpen, setIsFicaOpen] = useState(false);

  return (
    <main className="min-h-screen bg-[#06020A] text-white font-sans selection:bg-[#D4AF37]/30">
      {/* Global Carbon Fiber Texture */}
      <div className="fixed inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10 pointer-events-none"></div>

      <FicaModal isOpen={isFicaOpen} onClose={() => setIsFicaOpen(false)} />

      {/* BRANDING HEADER */}
      <nav className="relative z-50 flex items-center justify-between px-10 py-8 border-b border-[#D4AF37]/10 bg-[#06020A]/80 backdrop-blur-md sticky top-0">
        <div className="flex items-center gap-5 cursor-pointer" onClick={() => setView('home')}>
          {/* Logo Vibe */}
          <div className="w-14 h-14 bg-gradient-to-br from-[#D4AF37] to-[#8A6D1D] rounded-2xl flex items-center justify-center shadow-[0_0_30px_rgba(212,175,55,0.2)]">
             <span className="text-black text-2xl font-black italic">AP</span>
          </div>
          <div className="text-left">
            <h1 className="text-[#D4AF37] text-3xl font-black italic uppercase leading-none tracking-tighter">Air Park</h1>
            <p className="text-purple-500 text-[8px] font-black uppercase tracking-[0.4em] mt-1 opacity-60">Security Logistics</p>
          </div>
        </div>
        
        <div className="flex gap-4">
          <button onClick={() => setView('map')} className="bg-[#D4AF37] text-black font-black px-8 py-3 rounded-xl text-[10px] uppercase tracking-widest hover:scale-105 transition-all shadow-lg">Find Parking ⚡</button>
        </div>
      </nav>

      {/* CONTENT AREA */}
      <section className="relative z-10 max-w-6xl mx-auto p-10">
        {view === 'home' ? (
          <div className="animate-in fade-in duration-700">
            <header className="mb-16 text-left">
              <span className="text-[#D4AF37] font-black tracking-[0.5em] text-[10px] uppercase">Pretoria Perimeter Terminal</span>
              <h2 className="text-8xl font-black mb-4 tracking-tighter italic uppercase leading-none mt-4">
                Command <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-[#D4AF37]">Center</span>
              </h2>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
              <div onClick={() => setView('map')} className="bg-[#0D051A] border border-white/5 p-10 rounded-[3rem] hover:border-[#D4AF37]/50 transition-all cursor-pointer group text-left">
                <h3 className="text-purple-500 text-[10px] font-black uppercase tracking-[0.3em] mb-4">Action</h3>
                <p className="text-4xl font-black italic text-white group-hover:text-[#D4AF37] transition-colors uppercase tracking-tighter">Locate Secure Parking</p>
              </div>

              <div onClick={() => setIsFicaOpen(true)} className="bg-[#D4AF37] p-10 rounded-[3rem] hover:bg-white transition-all cursor-pointer group text-left">
                <h3 className="text-black/40 text-[10px] font-black uppercase tracking-widest mb-4">Identity</h3>
                <p className="text-4xl font-black italic text-black uppercase tracking-tighter">Complete FICA Vault</p>
              </div>
            </div>
            
            <div className="bg-[#120621]/40 border border-purple-500/10 p-10 rounded-[3rem] text-left">
               <p className="text-white/30 text-xs font-medium uppercase tracking-[0.2em]">System Status: <span className="text-green-500 font-black">Online & Encrypted</span></p>
            </div>
          </div>
        ) : (
          <MapView onBack={() => setView('home')} />
        )}
      </section>
    </main>
  );
}