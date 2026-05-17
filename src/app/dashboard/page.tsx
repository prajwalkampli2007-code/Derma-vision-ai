"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import { getUserScans } from "@/lib/firebase";
import ScanHistory from "@/components/ScanHistory";
import { DashboardCardSkeleton } from "@/components/LoadingSkeleton";
import Navbar from "@/components/Navbar";
import ChatBot from "@/components/ChatBot";
import type { ScanRecord } from "@/types";

export default function DashboardPage() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();
  const [scans, setScans] = useState<ScanRecord[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!authLoading && !user) { router.push("/login"); return; }
    if (user) {
      getUserScans(user.uid).then(data => { setScans(data); setLoading(false); });
    }
  }, [user, authLoading, router]);

  if (authLoading) return (
    <div className="min-h-screen bg-[#0a0f1e] flex items-center justify-center">
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-cyan-400/30 border-t-cyan-400" />
    </div>
  );

  const userName = user?.displayName || user?.email?.split("@")[0] || "User";
  const stats = [
    { label: "Total Scans", value: scans.length, icon: "🔬" },
    { label: "Last Condition", value: scans[0]?.condition || "None", icon: "🩺" },
    { label: "Last Severity", value: scans[0]?.severity || "None", icon: "📊" },
  ];

  return (
    <div className="min-h-screen bg-[#0a0f1e] text-white">
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-purple-600/5 rounded-full blur-3xl" />
      </div>

      <Navbar />

      <main className="relative z-10 max-w-5xl mx-auto px-4 py-10 sm:px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <h1 className="text-3xl font-black">Welcome back, <span className="gradient-text">{userName}</span></h1>
          <p className="text-gray-400 mt-1">Here is your skin health overview</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {loading ? [1,2,3].map(i => <DashboardCardSkeleton key={i} />) :
            stats.map((s, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
                className="glass p-5">
                <div className="text-2xl mb-2">{s.icon}</div>
                <div className="text-2xl font-black">{s.value}</div>
                <div className="text-gray-400 text-sm">{s.label}</div>
              </motion.div>
            ))
          }
        </div>

        <div className="mb-4 flex justify-between items-center">
          <h2 className="text-xl font-bold">Scan History</h2>
          <Link href="/scanner" className="px-4 py-2 gradient-bg rounded-full text-sm font-semibold hover:opacity-90 transition neon-glow">New Scan</Link>
        </div>

        {user && <ScanHistory userId={user.uid} />}
      </main>

      <ChatBot />
    </div>
  );
}
