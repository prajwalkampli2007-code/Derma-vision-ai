"use client";
import { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { useScanner } from "@/hooks/useScanner";
import ScannerCamera from "@/components/ScannerCamera";
import ScanResultComponent from "@/components/ScanResult";
import { ScanResultSkeleton } from "@/components/LoadingSkeleton";
import Navbar from "@/components/Navbar";
import ChatBot from "@/components/ChatBot";

const LANGUAGES = ["English", "Hindi", "Kannada", "Tamil", "Telugu", "Malayalam", "Spanish", "French", "Arabic"];

export default function ScannerPage() {
  const [language, setLanguage] = useState("English");
  const [voiceText, setVoiceText] = useState("");
  const [isListening, setIsListening] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { state, result, capturedImage, errorMessage, captureFromCamera, uploadFromDevice, reset } = useScanner(language);

  function handleFileUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) { uploadFromDevice(file); e.target.value = ""; }
  }

  function startVoice() {
    if (!("webkitSpeechRecognition" in window) && !("SpeechRecognition" in window)) { alert("Voice not supported. Try Chrome."); return; }
    const SR = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    const recognition = new SR();
    recognition.lang = language === "Hindi" ? "hi-IN" : language === "Tamil" ? "ta-IN" : language === "Kannada" ? "kn-IN" : "en-US";
    recognition.onstart = () => setIsListening(true);
    recognition.onend = () => setIsListening(false);
    recognition.onerror = () => setIsListening(false);
    recognition.onresult = (event: any) => setVoiceText(event.results[0][0].transcript);
    recognition.start();
  }

  return (
    <div className="min-h-screen bg-[#0a0f1e] text-white pb-12">
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-600/5 rounded-full blur-3xl" />
      </div>

      <Navbar />

      <main className="relative z-10 max-w-2xl mx-auto px-4 py-8 sm:px-6">
        <div className="flex items-center justify-between mb-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-3xl font-black">Skin <span className="gradient-text">Analysis</span></h1>
            <p className="text-gray-400 text-sm">Powered by Gemini AI · Preliminary results only</p>
          </motion.div>
          <select value={language} onChange={e => setLanguage(e.target.value)}
            className="bg-white/5 border border-white/10 rounded-xl px-3 py-1.5 text-xs text-white focus:outline-none focus:border-cyan-400/50">
            {LANGUAGES.map(l => <option key={l} value={l} className="bg-[#0d1628]">{l}</option>)}
          </select>
        </div>

        <div className="glass p-3 mb-6 flex items-center gap-2 border border-amber-400/15">
          <span className="text-amber-400 text-lg">⚠️</span>
          <p className="text-amber-400/80 text-xs">Preliminary AI analysis only. This is NOT a medical diagnosis. Always consult a qualified dermatologist.</p>
        </div>

        {state === "idle" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
            <ScannerCamera onCapture={captureFromCamera} />
            <button onClick={() => fileInputRef.current?.click()}
              className="w-full glass py-4 rounded-xl text-sm font-semibold hover:border-purple-400/30 border border-white/5 transition-all flex items-center justify-center gap-2">
              📁 Upload Image from Device
            </button>
            <input ref={fileInputRef} type="file" accept="image/*" onChange={handleFileUpload} className="hidden" />

            <div className="glass p-4 border border-white/5">
              <div className="flex items-center gap-3 mb-3">
                <button onClick={startVoice}
                  className={`w-10 h-10 rounded-full flex items-center justify-center transition ${isListening ? "bg-red-500 animate-pulse" : "gradient-bg"}`}>
                  🎙️
                </button>
                <div>
                  <p className="text-sm font-semibold">{isListening ? "Listening..." : "Describe Symptoms by Voice"}</p>
                  <p className="text-xs text-gray-400">Speak in your selected language</p>
                </div>
              </div>
              {voiceText && <p className="text-sm text-gray-300 italic">"{voiceText}"</p>}
            </div>
          </motion.div>
        )}

        {(state === "capturing" || state === "analyzing") && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
            {capturedImage && (
              <div className="rounded-2xl overflow-hidden border border-cyan-400/20 relative">
                <img src={capturedImage} alt="Captured" className="w-full object-cover opacity-60" style={{ maxHeight: "240px" }} />
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
                  <div className="scan-ring w-24 h-24 flex items-center justify-center">
                    <div className="w-16 h-16 border-2 border-cyan-400/50 border-t-cyan-400 rounded-full animate-spin" />
                  </div>
                  <p className="text-cyan-400 font-semibold">{state === "capturing" ? "Reading image..." : "AI analyzing..."}</p>
                  <p className="text-gray-400 text-xs">This takes 5-15 seconds</p>
                </div>
              </div>
            )}
            <ScanResultSkeleton />
          </motion.div>
        )}

        {state === "error" && (
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="glass p-8 text-center border border-red-500/15">
            <div className="text-5xl mb-4">⚠️</div>
            <h3 className="text-lg font-bold mb-2">Analysis Failed</h3>
            <p className="text-gray-400 text-sm mb-6">{errorMessage || "Please try again with a clearer image."}</p>
            <div className="flex gap-3 justify-center">
              <button onClick={reset} className="px-6 py-2.5 gradient-bg rounded-full text-sm font-semibold hover:opacity-90 transition">Try Again</button>
              <a href="tel:112" className="px-6 py-2.5 bg-red-500/20 border border-red-500/30 rounded-full text-sm font-semibold text-red-400 hover:bg-red-500/30 transition">Emergency</a>
            </div>
          </motion.div>
        )}

        <AnimatePresence>
          {state === "done" && result && (
            <ScanResultComponent result={result} capturedImage={capturedImage} onNewScan={reset} />
          )}
        </AnimatePresence>
      </main>

      <ChatBot language={language} />
    </div>
  );
}

---

