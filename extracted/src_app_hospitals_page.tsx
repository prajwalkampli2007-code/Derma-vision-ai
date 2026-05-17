"use client";
import Navbar from "@/components/Navbar";
import HospitalMap from "@/components/HospitalMap";
import ChatBot from "@/components/ChatBot";

export default function HospitalsPage() {
  return (
    <div className="min-h-screen bg-[#0a0f1e] text-white">
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl" />
      </div>

      <Navbar />

      <main className="relative z-10 max-w-2xl mx-auto px-4 py-10 sm:px-6">
        <div className="mb-8">
          <h1 className="text-3xl font-black mb-2">Find <span className="gradient-text">Hospitals</span></h1>
          <p className="text-gray-400 text-sm">Locate nearby dermatologists and hospitals using free OpenStreetMap</p>
        </div>
        <HospitalMap />
      </main>

      <ChatBot />
    </div>
  );
}

---

