# -*- coding: utf-8 -*-
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1] / "src"

def w(rel: str, content: str) -> None:
    path = ROOT / rel
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(content, encoding="utf-8")
    print("wrote", rel)

w("components/ScanHistory.tsx", r'''"use client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { getUserScans } from "@/lib/firebase";
import { HistoryCardSkeleton } from "@/components/LoadingSkeleton";

interface Scan {
  id: string; condition: string; confidence: number; severity: string;
  description: string; language: string; thumbnail?: string; createdAt: string; disclaimer: string;
}

const SEVERITY_STYLES: Record<string, string> = {
  Mild: "text-emerald-400 bg-emerald-400/10 border-emerald-400/20",
  Moderate: "text-amber-400 bg-amber-400/10 border-amber-400/20",
  Severe: "text-red-400 bg-red-400/10 border-red-400/20",
  Unknown: "text-gray-400 bg-gray-400/10 border-gray-400/20",
};

export default function ScanHistory({ userId }: { userId: string }) {
  const [scans, setScans] = useState<Scan[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [expanded, setExpanded] = useState<string | null>(null);

  useEffect(() => {
    if (!userId) return;
    getUserScans(userId).then(data => { setScans(data as Scan[]); setLoading(false); })
      .catch(() => { setError("Failed to load scan history."); setLoading(false); });
  }, [userId]);

  function formatDate(iso: string) {
    try { return new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }); }
    catch { return iso; }
  }

  if (loading) return <div className="grid grid-cols-1 gap-4 md:grid-cols-2">{[1,2,3,4].map(i => <HistoryCardSkeleton key={i} />)}</motion.div>;
  if (error) return <div className="glass p-6 text-center border border-red-500/15"><p className="text-red-400 text-sm">{error}</p></motion.div>;
  if (scans.length === 0) return (
    <div className="glass p-12 text-center">
      <div className="mb-4 text-5xl">🔬</motion.div>
      <h3 className="mb-2 text-lg font-bold">No Scans Yet</h3>
      <p className="mb-6 text-sm text-gray-400">Start your first skin analysis to see results here</p>
      <a href="/scanner" className="rounded-full gradient-bg px-6 py-3 text-sm font-semibold transition hover:opacity-90">Start First Scan</a>
    </motion.div>
  );

  return (
    <div className="space-y-4">
      <p className="text-sm text-gray-400">{scans.length} total scans</p>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {scans.map((scan, i) => (
          <motion.div key={scan.id} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}
            className="glass cursor-pointer border border-white/5 p-5 transition hover:border-cyan-400/20"
            onClick={() => setExpanded(expanded === scan.id ? null : scan.id)}>
            <div className="mb-3 flex items-start justify-between gap-2">
              <motion.div className="flex items-start gap-3">
                {scan.thumbnail && <img src={scan.thumbnail} alt="Scan" className="h-12 w-12 flex-shrink-0 rounded-lg object-cover border border-white/10" />}
                <div><h3 className="font-bold">{scan.condition}</h3><p className="mt-0.5 text-xs text-gray-500">{formatDate(scan.createdAt)}</p></motion.div>
              </motion.div>
              <span className={`flex-shrink-0 rounded-full border px-2.5 py-1 text-xs font-semibold ${SEVERITY_STYLES[scan.severity] || SEVERITY_STYLES.Unknown}`}>{scan.severity}</span>
            </motion.div>
            <div className="mb-3 flex items-center gap-2">
              <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/10">
                <div className="h-1.5 rounded-full gradient-bg transition-all" style={{ width: `${scan.confidence}%` }} />
              </motion.div>
              <span className="text-xs text-cyan-400">{scan.confidence}%</span>
            </motion.div>
            {expanded === scan.id && (
              <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }}
                className="mt-3 space-y-3 border-t border-white/5 pt-3">
                <p className="text-sm text-gray-300 leading-relaxed">{scan.description}</p>
                <p className="text-xs text-amber-400/60">⚠️ {scan.disclaimer}</p>
              </motion.div>
            )}
            <p className="mt-2 text-right text-xs text-gray-600">{expanded === scan.id ? "▲ Less" : "▼ More"}</p>
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  );
}
''')

# fix accidental motion.div in static divs
for rel in ["components/ScanHistory.tsx"]:
    p = ROOT / rel
    lines = p.read_text(encoding="utf-8").split("\n")
    fixed = []
    for line in lines:
        if "motion.div" in line and "initial=" not in line and "exit=" not in line and "animate=" not in line:
            line = line.replace("motion.div", "div")
        fixed.append(line)
    p.write_text("\n".join(fixed), encoding="utf-8")

print("ScanHistory done")
