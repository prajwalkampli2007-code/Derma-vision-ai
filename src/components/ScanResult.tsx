"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { ScanResult as ScanResultType } from "@/types/index";
import { generatePDFReport } from "@/utils/generatePDFReport";

interface ScanResultProps {
  result: ScanResultType;
  capturedImage: string | null;
  onNewScan: () => void;
}

const SEVERITY_STYLES: Record<string, string> = {
  Mild: "text-emerald-400 bg-emerald-400/10 border-emerald-400/30",
  Moderate: "text-amber-400 bg-amber-400/10 border-amber-400/30",
  Severe: "text-red-400 bg-red-400/10 border-red-400/30",
  Unknown: "text-gray-400 bg-gray-400/10 border-gray-400/30",
};

export default function ScanResult({ result, capturedImage, onNewScan }: ScanResultProps) {
  const handleDownloadPDF = () => {
    generatePDFReport({
      condition: result.condition,
      severity: result.severity,
      confidence: result.confidence,
      description: result.description,
      recommendations: result.recommendations,
      generalMedicines: [
        "Over-the-counter topical creams",
        "Antihistamines for itching",
        "Moisturizers for dry skin"
      ],
      ayurvedicMedicines: [
        "Aloe vera gel for soothing",
        "Turmeric paste for inflammation",
        "Neem oil for cleansing"
      ],
      precautions: [
        "Avoid scratching the affected area",
        "Keep the area clean and dry",
        "Avoid harsh soaps and chemicals",
        "Consult a doctor if condition worsens"
      ],
      disclaimer: result.disclaimer,
      imageDataUrl: capturedImage || undefined
    });
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
      {!result.isValidSkinImage && (
        <div className="glass border border-amber-400/20 p-4">
          <p className="flex items-center gap-2 text-sm text-amber-400">
            <span>⚠️</span> This does not appear to be a skin image. Please upload a clear photo of the affected area.
          </p>
        </div>
      )}

      {capturedImage && (
        <div className="overflow-hidden rounded-2xl border border-white/10">
          <img src={capturedImage} alt="Analyzed skin" className="w-full object-cover" style={{ maxHeight: "240px" }} />
        </div>
      )}

      <div className="glass space-y-5 p-6">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 className="text-2xl font-black">{result.condition}</h2>
            <p className="mt-1 text-sm text-gray-400">Detected condition</p>
          </div>
          <span className={`flex-shrink-0 rounded-full border px-3 py-1.5 text-sm font-bold ${SEVERITY_STYLES[result.severity] || SEVERITY_STYLES.Unknown}`}>
            {result.severity}
          </span>
        </div>

        <div>
          <div className="mb-2 flex items-center justify-between text-sm">
            <span className="text-gray-400">AI Confidence Score</span>
            <span className="font-black text-cyan-400">{result.confidence}%</span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
            <motion.div initial={{ width: 0 }} animate={{ width: `${result.confidence}%` }} transition={{ duration: 1.2, ease: "easeOut" }}
              className="h-2 rounded-full gradient-bg" />
          </div>
          <p className="mt-1.5 text-xs text-gray-500">
            {result.confidence >= 80 ? "High confidence result" : result.confidence >= 60 ? "Moderate confidence — consider consulting a doctor" : "Low confidence — please consult a dermatologist"}
          </p>
        </div>

        <div>
          <h3 className="mb-2 text-sm font-semibold text-gray-300">AI Observation</h3>
          <p className="text-sm leading-relaxed text-gray-400">{result.description}</p>
        </div>

        {result.recommendations && result.recommendations.length > 0 && (
          <div>
            <h3 className="mb-3 text-sm font-semibold text-gray-300">Recommendations</h3>
            <ul className="space-y-2">
              {result.recommendations.map((rec, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-gray-400">
                  <span className="mt-0.5 text-cyan-400 flex-shrink-0">→</span> {rec}
                </li>
              ))}
            </ul>
          </div>
        )}

        {result.severity === "Severe" && (
          <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-4">
            <p className="mb-2 flex items-center gap-2 font-bold text-red-400">🚨 Severe Condition Detected</p>
            <p className="text-sm text-red-300">Please seek immediate medical attention from a qualified dermatologist or visit a hospital.</p>
            <a href="tel:112" className="mt-3 inline-block rounded-full bg-red-500 px-5 py-2 text-sm font-bold text-white transition hover:bg-red-400">Call Emergency: 112</a>
          </div>
        )}

        <div className="rounded-xl border border-amber-400/20 bg-amber-400/5 p-4">
          <p className="text-xs leading-relaxed text-amber-400/80">⚠️ {result.disclaimer}</p>
        </div>
      </div>

      <div className="flex gap-3 flex-wrap">
        <button onClick={onNewScan}
          className="flex-1 min-w-[120px] rounded-xl gradient-bg py-3 text-sm font-bold transition hover:opacity-90 neon-glow">New Scan</button>
        <button onClick={handleDownloadPDF}
          className="flex-1 min-w-[120px] rounded-xl border border-white/10 bg-white/5 py-3 text-center text-sm font-semibold transition hover:border-cyan-400/30 hover:bg-cyan-400/5 flex items-center justify-center gap-2">
          📄 Download PDF
        </button>
        <Link href="/hospitals"
          className="flex-1 min-w-[120px] rounded-xl border border-white/10 bg-white/5 py-3 text-center text-sm font-semibold transition hover:border-white/20">Find Doctor</Link>
      </div>
    </motion.div>
  );
}
