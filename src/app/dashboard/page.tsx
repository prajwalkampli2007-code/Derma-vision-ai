"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { useState, useEffect } from "react";
import { DashboardCardSkeleton, HistoryCardSkeleton } from "@/components/LoadingSkeleton";

const SEVERITY_COLORS: Record<string, string> = {
  Mild: "text-emerald-400 bg-emerald-400/10 border-emerald-400/20",
  Moderate: "text-amber-400 bg-amber-400/10 border-amber-400/20",
  Severe: "text-red-400 bg-red-400/10 border-red-400/20",
  Unknown: "text-gray-400 bg-gray-400/10 border-gray-400/20",
};

// Member 3 will replace this mock with real Firebase data
const MOCK_SCANS = [
  { id: "1", condition: "Acne", severity: "Mild", confidence: 87, createdAt: "2025-01-15T10:30:00Z" },
  { id: "2", condition: "Eczema", severity: "Moderate", confidence: 74, createdAt: "2025-01-14T14:20:00Z" },
  { id: "3", condition: "Dry Skin", severity: "Mild", confidence: 91, createdAt: "2025-01-13T09:10:00Z" },
];

export default function DashboardPage() {
  const [scans, setScans] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [userName, setUserName] = useState("User");

  useEffect(() => {
    // Member 3 replaces this with real Firestore fetch
    setTimeout(() => {
      setScans(MOCK_SCANS);
      setLoading(false);
    }, 1500);
  }, []);

  const stats = [
    { label: "Total Scans", value: scans.length, icon: "🔬" },
    { label: "Last Condition", value: scans[0]?.condition || "None", icon: "🩺" },
    { label: "Last Severity", value: scans[0]?.severity || "None", icon: "📊" },
  ];

  return (
    <div className="min-h-screen bg-[#0a0f1e] text-white">
      
      {/* Fixed background */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-purple-600/5 rounded-full blur-3xl" />
      </div>

      {/* Header */}
      <header className="relative z-10 border-b border-white/5 px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 gradient-bg rounded-full flex items-center justify-center text-sm">🔬</div>
          <span className="font-black gradient-text">DermaVision AI</span>
        </div>
        <div className="flex items-center gap-4">
          <Link href="/scanner" className="px-4 py-2 gradient-bg rounded-full text-sm font-semibold hover:opacity-90 transition neon-glow">
            New Scan
          </Link>
          <button className="text-gray-400 hover:text-white transition text-sm">Logout</button>
        </div>
      </header>

      <main className="relative z-10 max-w-5xl mx-auto px-6 py-10">
        
        {/* Welcome */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <h1 className="text-3xl font-black">Welcome back, <span className="gradient-text">{userName}</span></h1>
          <p className="text-gray-400 mt-1">Here is your skin health overview</p>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {loading ? [1,2,3].map(i => <DashboardCardSkeleton key={i} />) :
            stats.map((s, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="glass p-5">
                <div className="text-2xl mb-2">{s.icon}</div>
                <div className="text-2xl font-black">{s.value}</div>
                <div className="text-gray-400 text-sm">{s.label}</div>
              </motion.div>
            ))
          }
        </div>

        {/* Scan history */}
        <div className="mb-4 flex justify-between items-center">
          <h2 className="text-xl font-bold">Scan History</h2>
          <span className="text-gray-400 text-sm">{scans.length} scans</span>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[1,2,3,4].map(i => <HistoryCardSkeleton key={i} />)}
          </div>
        ) : scans.length === 0 ? (
          <div className="glass p-12 text-center">
            <div className="text-5xl mb-4">🔬</div>
            <h3 className="text-xl font-bold mb-2">No scans yet</h3>
            <p className="text-gray-400 mb-6">Start your first skin analysis scan</p>
            <Link href="/scanner" className="px-6 py-3 gradient-bg rounded-full font-semibold hover:opacity-90 transition neon-glow">
              Start First Scan
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {scans.map((scan, i) => (
              <motion.div key={scan.id} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }} className="glass p-5 hover:border-white/15 border border-white/5 transition-all">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h3 className="font-bold">{scan.condition}</h3>
                    <p className="text-gray-400 text-xs mt-0.5">{new Date(scan.createdAt).toLocaleDateString()}</p>
                  </div>
                  <span className={`text-xs px-2.5 py-1 rounded-full border font-medium ${SEVERITY_COLORS[scan.severity]}`}>
                    {scan.severity}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex-1 bg-white/10 rounded-full h-1.5">
                    <div className="h-1.5 rounded-full gradient-bg transition-all" style={{ width: `${scan.confidence}%` }} />
                  </div>
                  <span className="text-xs text-gray-400">{scan.confidence}%</span>
                </div>
                <p className="text-xs text-amber-400/50 mt-3">Preliminary result only</p>
              </motion.div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}