"use client";
import { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { useAuth } from "@/hooks/useAuth";
import { analyzeSkinImage, ScanResult } from "@/lib/gemini";
import { saveScanResult } from "@/lib/firebase";

const LANGUAGES = ["English","Hindi","Kannada","Tamil","Telugu","Malayalam","Spanish","French","Arabic"];

const SEVERITY_STYLES: Record<string, string> = {
  Mild: "text-emerald-400 bg-emerald-400/10 border-emerald-400/30",
  Moderate: "text-amber-400 bg-amber-400/10 border-amber-400/30",
  Severe: "text-red-400 bg-red-400/10 border-red-400/30",
  Unknown: "text-gray-400 bg-gray-400/10 border-gray-400/30",
};

export default function ScannerPage() {
  const { user } = useAuth();
  const [language, setLanguage] = useState("English");
  const [state, setState] = useState<"idle"|"analyzing"|"done"|"error">("idle");
  const [result, setResult] = useState<ScanResult | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState("");
  const [cameraActive, setCameraActive] = useState(false);
  const [cameraError, setCameraError] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  async function startCamera() {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } });
      streamRef.current = stream;
      if (videoRef.current) videoRef.current.srcObject = stream;
      setCameraActive(true);
      setCameraError(false);
    } catch {
      setCameraError(true);
    }
  }

  function stopCamera() {
    streamRef.current?.getTracks().forEach(t => t.stop());
    streamRef.current = null;
    setCameraActive(false);
  }

  async function capturePhoto() {
    if (!videoRef.current) return;
    const canvas = document.createElement("canvas");
    canvas.width = videoRef.current.videoWidth || 640;
    canvas.height = videoRef.current.videoHeight || 480;
    canvas.getContext("2d")?.drawImage(videoRef.current, 0, 0);
    const dataUrl = canvas.toDataURL("image/jpeg", 0.85);
    stopCamera();
    setPreview(dataUrl);
    await runAnalysis(dataUrl.split(",")[1]);
  }

  function handleUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) { setErrorMsg("Please select an image file."); setState("error"); return; }
    if (file.size > 5 * 1024 * 1024) { setErrorMsg("Image too large. Use under 5MB."); setState("error"); return; }
    const reader = new FileReader();
    reader.onload = async (ev) => {
      const dataUrl = ev.target?.result as string;
      setPreview(dataUrl);
      await runAnalysis(dataUrl.split(",")[1]);
    };
    reader.readAsDataURL(file);
  }

  async function runAnalysis(base64: string) {
    setState("analyzing");
    setErrorMsg("");
    setResult(null);
    try {
      const res = await analyzeSkinImage(base64, language);
      setResult(res);
      setState(res.error ? "error" : "done");
      if (res.error) setErrorMsg(res.errorMessage || "Analysis failed. Please try again.");
      if (!res.error && user) {
        await saveScanResult(user.uid, {
          condition: res.condition,
          confidence: res.confidence,
          severity: res.severity,
          description: res.description,
          recommendations: res.recommendations,
          language,
        });
      }
    } catch {
      setState("error");
      setErrorMsg("Analysis failed. Please check your connection and try again.");
    }
  }

  function reset() {
    setState("idle");
    setResult(null);
    setPreview(null);
    setErrorMsg("");
    setCameraError(false);
    if (fileRef.current) fileRef.current.value = "";
  }

  return (
    <div className="min-h-screen bg-[#0a0f1e] text-white pb-20">
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full blur-3xl" style={{ background: "rgba(0,212,255,0.05)" }} />
      </div>

      <header className="relative z-10 border-b border-white/5 px-6 py-4 flex justify-between items-center">
        <Link href="/dashboard" className="text-gray-400 hover:text-white transition text-sm">← Dashboard</Link>
        <span className="font-black gradient-text">AI Scanner</span>
        <select value={language} onChange={e => setLanguage(e.target.value)}
          className="bg-white/5 border border-white/10 rounded-xl px-3 py-1.5 text-xs text-white focus:outline-none">
          {LANGUAGES.map(l => <option key={l} value={l} className="bg-[#0d1628]">{l}</option>)}
        </select>
      </header>

      <main className="relative z-10 max-w-2xl mx-auto px-6 py-8">
        <div className="text-center mb-6">
          <h1 className="text-3xl font-black mb-2">Skin <span className="gradient-text">Analysis</span></h1>
          <p className="text-gray-400 text-sm">Powered by Gemini AI · Preliminary results only</p>
        </div>

        <div className="glass p-3 mb-6 flex items-center gap-2 border border-amber-400/15 rounded-xl">
          <span className="text-amber-400 text-lg">⚠️</span>
          <p className="text-amber-400/80 text-xs">Preliminary AI analysis only. NOT a medical diagnosis. Always consult a qualified dermatologist.</p>
        </div>

        {/* IDLE */}
        {state === "idle" && (
          <div className="space-y-4">
            {!cameraActive && (
              <div className="glass p-10 text-center rounded-2xl border-2 border-dashed border-white/10">
                {cameraError ? (
                  <div className="space-y-2">
                    <div className="text-5xl">📷</div>
                    <p className="text-red-400 text-sm">Camera not available</p>
                    <p className="text-gray-500 text-xs">Please upload an image instead</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <div className="text-5xl">🔬</div>
                    <p className="text-gray-300 font-semibold">Start Skin Analysis</p>
                    <p className="text-gray-500 text-sm">Use camera or upload a skin photo</p>
                  </div>
                )}
              </div>
            )}

            {cameraActive && (
              <div className="relative rounded-2xl overflow-hidden border border-cyan-400/20">
                <video ref={videoRef} autoPlay playsInline muted className="w-full" style={{ aspectRatio: "4/3", objectFit: "cover" }} />
                <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-4">
                  <button onClick={capturePhoto}
                    className="w-16 h-16 rounded-full gradient-bg neon-glow flex items-center justify-center text-2xl hover:scale-105 transition">
                    📸
                  </button>
                  <button onClick={stopCamera}
                    className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-lg hover:bg-white/20 transition">
                    ✕
                  </button>
                </div>
              </div>
            )}

            <div className={`grid gap-3 ${cameraActive || cameraError ? "grid-cols-1" : "grid-cols-2"}`}>
              {!cameraActive && !cameraError && (
                <button onClick={startCamera}
                  className="glass py-4 rounded-xl text-sm font-semibold border border-white/5 hover:border-cyan-400/30 transition-all">
                  📷 Open Camera
                </button>
              )}
              <button onClick={() => fileRef.current?.click()}
                className="glass py-4 rounded-xl text-sm font-semibold border border-white/5 hover:border-purple-400/30 transition-all">
                📁 Upload Image
              </button>
              <input ref={fileRef} type="file" accept="image/*" onChange={handleUpload} className="hidden" />
            </div>
          </div>
        )}

        {/* ANALYZING */}
        {state === "analyzing" && (
          <div className="space-y-4">
            {preview && (
              <div className="relative rounded-2xl overflow-hidden border border-cyan-400/20">
                <img src={preview} alt="Analyzing" className="w-full object-cover opacity-40" style={{ maxHeight: "250px" }} />
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
                  <div className="w-16 h-16 border-2 border-cyan-400/30 border-t-cyan-400 rounded-full animate-spin" />
                  <p className="text-cyan-400 font-bold text-lg">AI Analyzing...</p>
                  <p className="text-gray-400 text-xs">Scanning skin condition</p>
                </div>
              </div>
            )}
            <div className="glass p-6 space-y-4 rounded-2xl">
              <div className="skeleton h-6 w-2/3 rounded" />
              <div className="skeleton h-4 w-full rounded" />
              <div className="skeleton h-4 w-4/5 rounded" />
              <div className="skeleton h-20 w-full rounded" />
              <div className="skeleton h-4 w-3/4 rounded" />
            </div>
          </div>
        )}

        {/* ERROR */}
        {state === "error" && (
          <div className="glass p-8 text-center border border-red-500/15 rounded-2xl">
            <div className="text-5xl mb-4">⚠️</div>
            <h3 className="text-lg font-bold mb-2">Analysis Failed</h3>
            <p className="text-gray-400 text-sm mb-6">{errorMsg}</p>
            <button onClick={reset}
              className="px-6 py-3 gradient-bg rounded-full text-sm font-semibold hover:opacity-90 transition neon-glow">
              Try Again
            </button>
          </div>
        )}

        {/* RESULT */}
        {state === "done" && result && (
          <AnimatePresence>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
              {preview && (
                <div className="rounded-2xl overflow-hidden border border-white/10">
                  <img src={preview} alt="Scanned" className="w-full object-cover" style={{ maxHeight: "220px" }} />
                </div>
              )}

              {/* Main Result */}
              <div className="glass p-6 rounded-2xl space-y-5">
                <div className="flex justify-between items-start">
                  <div>
                    <h2 className="text-2xl font-black">{result.condition}</h2>
                    <p className="text-gray-400 text-sm mt-1">Detected condition</p>
                  </div>
                  <span className={`px-3 py-1.5 rounded-full text-sm font-bold border ${SEVERITY_STYLES[result.severity] || SEVERITY_STYLES.Unknown}`}>
                    {result.severity}
                  </span>
                </div>

                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-400">AI Confidence</span>
                    <span className="font-black text-cyan-400">{result.confidence}%</span>
                  </div>
                  <div className="w-full bg-white/10 rounded-full h-2">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${result.confidence}%` }}
                      transition={{ duration: 1.2, ease: "easeOut" }}
                      className="h-2 rounded-full gradient-bg"
                    />
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-bold text-gray-300 mb-2">🔍 AI Observation</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{result.description}</p>
                </div>

                {result.recommendations?.length > 0 && (
                  <div>
                    <h3 className="text-sm font-bold text-gray-300 mb-3">✅ Recommendations</h3>
                    <ul className="space-y-2">
                      {result.recommendations.map((r, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-gray-400">
                          <span className="text-cyan-400 mt-0.5 flex-shrink-0">→</span>{r}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* General Medicines */}
              {result.generalMedicines?.length > 0 && (
                <div className="glass p-5 rounded-2xl border border-blue-400/15">
                  <h3 className="text-sm font-bold text-blue-400 mb-3 flex items-center gap-2">
                    💊 General Medicines
                    <span className="text-xs text-gray-500 font-normal">(consult doctor before use)</span>
                  </h3>
                  <ul className="space-y-2">
                    {result.generalMedicines.map((m, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-gray-300">
                        <span className="text-blue-400 mt-0.5 flex-shrink-0">💊</span>{m}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Ayurvedic Medicines */}
              {result.ayurvedicMedicines?.length > 0 && (
                <div className="glass p-5 rounded-2xl border border-emerald-400/15">
                  <h3 className="text-sm font-bold text-emerald-400 mb-3 flex items-center gap-2">
                    🌿 Ayurvedic Remedies
                    <span className="text-xs text-gray-500 font-normal">(natural alternatives)</span>
                  </h3>
                  <ul className="space-y-2">
                    {result.ayurvedicMedicines.map((m, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-gray-300">
                        <span className="text-emerald-400 mt-0.5 flex-shrink-0">🌿</span>{m}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Precautions */}
              {result.precautions?.length > 0 && (
                <div className="glass p-5 rounded-2xl border border-amber-400/15">
                  <h3 className="text-sm font-bold text-amber-400 mb-3">⚠️ Precautions</h3>
                  <ul className="space-y-2">
                    {result.precautions.map((p, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-gray-300">
                        <span className="text-amber-400 mt-0.5 flex-shrink-0">⚠️</span>{p}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Severe alert */}
              {result.severity === "Severe" && (
                <div className="p-4 bg-red-500/10 border border-red-500/30 rounded-xl">
                  <p className="font-bold text-red-400 mb-1">🚨 Severe Condition Detected</p>
                  <p className="text-sm text-red-300 mb-3">Please seek immediate medical attention from a qualified dermatologist.</p>
                  <a href="tel:112" className="inline-block px-5 py-2 bg-red-500 rounded-full text-sm font-bold hover:bg-red-400 transition">
                    Call Emergency: 112
                  </a>
                </div>
              )}

              {/* Disclaimer */}
              <div className="p-4 bg-amber-400/5 border border-amber-400/20 rounded-xl">
                <p className="text-amber-400/80 text-xs leading-relaxed">⚠️ {result.disclaimer}</p>
              </div>

              <div className="flex gap-3">
                <button onClick={reset}
                  className="flex-1 py-3 gradient-bg rounded-xl font-bold text-sm hover:opacity-90 transition neon-glow">
                  New Scan
                </button>
                <Link href="/dashboard"
                  className="flex-1 py-3 glass border border-white/10 rounded-xl font-semibold text-sm text-center hover:border-white/20 transition">
                  Dashboard
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>
        )}
      </main>
    </div>
  );
}