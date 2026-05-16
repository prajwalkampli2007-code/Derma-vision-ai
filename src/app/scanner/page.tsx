"use client";

import { useRef, useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useScanner } from "@/hooks/useScanner";
import { ScanResultSkeleton } from "@/components/LoadingSkeleton";
import Link from "next/link";

const LANGUAGES = [
  "English",
  "Hindi",
  "Kannada",
  "Tamil",
  "Telugu",
  "Malayalam",
  "Spanish",
  "French",
  "Arabic",
];

const VOICE_LANG: Record<string, string> = {
  English: "en-US",
  Hindi: "hi-IN",
  Kannada: "kn-IN",
  Tamil: "ta-IN",
  Telugu: "te-IN",
  Malayalam: "ml-IN",
  Spanish: "es-ES",
  French: "fr-FR",
  Arabic: "ar-SA",
};

const SEVERITY_STYLES: Record<string, string> = {
  Mild: "text-emerald-400 bg-emerald-400/10 border-emerald-400/30",
  Moderate: "text-amber-400 bg-amber-400/10 border-amber-400/30",
  Severe: "text-red-400 bg-red-400/10 border-red-400/30",
  Unknown: "text-gray-400 bg-gray-400/10 border-gray-400/30",
};

export default function ScannerPage() {
  const [language, setLanguage] = useState("English");
  const [cameraActive, setCameraActive] = useState(false);
  const [cameraError, setCameraError] = useState(false);
  const [voiceText, setVoiceText] = useState("");
  const [isListening, setIsListening] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const {
    state,
    result,
    capturedImage,
    errorMessage,
    captureFromCamera,
    uploadFromDevice,
    reset,
  } = useScanner(language);

  useEffect(() => {
    if (cameraActive && videoRef.current && streamRef.current) {
      videoRef.current.srcObject = streamRef.current;
    }
  }, [cameraActive]);

  async function startCamera() {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: "environment",
          width: { ideal: 1280 },
          height: { ideal: 720 },
        },
      });
      streamRef.current = stream;
      setCameraActive(true);
      setCameraError(false);
    } catch {
      setCameraError(true);
      setCameraActive(false);
    }
  }

  function stopCamera() {
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
    setCameraActive(false);
  }

  async function capturePhoto() {
    if (!videoRef.current) return;
    const canvas = document.createElement("canvas");
    canvas.width = videoRef.current.videoWidth;
    canvas.height = videoRef.current.videoHeight;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.drawImage(videoRef.current, 0, 0);
    const base64 = canvas.toDataURL("image/jpeg", 0.8).split(",")[1];
    stopCamera();
    await captureFromCamera(base64);
  }

  function handleFileUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) uploadFromDevice(file);
  }

  function startVoice() {
    if (
      !("webkitSpeechRecognition" in window) &&
      !("SpeechRecognition" in window)
    ) {
      alert("Voice not supported in this browser. Try Chrome.");
      return;
    }
    const Win = window as Window & {
      SpeechRecognition?: new () => SpeechRecognition;
      webkitSpeechRecognition?: new () => SpeechRecognition;
    };
    const SpeechRecognitionCtor =
      Win.SpeechRecognition ?? Win.webkitSpeechRecognition;
    if (!SpeechRecognitionCtor) return;

    const recognition = new SpeechRecognitionCtor();
    recognition.lang = VOICE_LANG[language] ?? "en-US";
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onstart = () => setIsListening(true);
    recognition.onend = () => setIsListening(false);
    recognition.onerror = () => setIsListening(false);
    recognition.onresult = (event: SpeechRecognitionEvent) => {
      const text = event.results[0][0].transcript;
      setVoiceText(text);
    };
    recognition.start();
  }

  return (
    <div className="min-h-screen bg-[#0a0f1e] text-white pb-12">
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-600/5 rounded-full blur-3xl" />
      </div>

      <header className="relative z-10 border-b border-white/5 px-6 py-4 flex justify-between items-center">
        <Link
          href="/dashboard"
          className="text-gray-400 hover:text-white transition text-sm flex items-center gap-2"
        >
          ← Dashboard
        </Link>
        <span className="font-black gradient-text">AI Scanner</span>
        <select
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
          className="bg-white/5 border border-white/10 rounded-xl px-3 py-1.5 text-xs text-white focus:outline-none focus:border-cyan-400/50"
        >
          {LANGUAGES.map((l) => (
            <option key={l} value={l} className="bg-[#0d1628]">
              {l}
            </option>
          ))}
        </select>
      </header>

      <main className="relative z-10 max-w-2xl mx-auto px-6 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-3xl font-black mb-2">
            Skin <span className="gradient-text">Analysis</span>
          </h1>
          <p className="text-gray-400 text-sm">
            Powered by Gemini AI · Preliminary results only
          </p>
        </motion.div>

        <div className="glass p-3 mb-6 flex items-center gap-2 border border-amber-400/15">
          <span className="text-amber-400 text-lg">⚠️</span>
          <p className="text-amber-400/80 text-xs">
            Preliminary AI analysis only. This is NOT a medical diagnosis.
            Always consult a qualified dermatologist.
          </p>
        </div>

        {state === "idle" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-4"
          >
            {!cameraActive && (
              <div className="glass p-8 text-center border-2 border-dashed border-white/10 hover:border-cyan-400/30 transition-all">
                {cameraError ? (
                  <div className="space-y-3">
                    <div className="text-4xl">📷</div>
                    <p className="text-gray-400 text-sm">Camera not available</p>
                    <p className="text-gray-500 text-xs">
                      Please upload an image instead
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="scan-ring w-20 h-20 mx-auto flex items-center justify-center text-4xl">
                      📷
                    </div>
                    <p className="text-gray-300">Start your skin analysis</p>
                    <p className="text-gray-500 text-sm">
                      Use camera or upload a photo of the affected area
                    </p>
                  </div>
                )}
              </div>
            )}

            {cameraActive && (
              <div className="relative rounded-2xl overflow-hidden border border-cyan-400/20">
                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  muted
                  className="w-full aspect-video object-cover"
                />
                <div
                  className="absolute inset-0 border-4 border-transparent pointer-events-none"
                  style={{
                    background:
                      "linear-gradient(#00d4ff, #00d4ff) top left, linear-gradient(#00d4ff, #00d4ff) top right, linear-gradient(#00d4ff, #00d4ff) bottom left, linear-gradient(#00d4ff, #00d4ff) bottom right",
                    backgroundSize: "20px 3px, 3px 20px, 20px 3px, 3px 20px",
                    backgroundRepeat: "no-repeat",
                    backgroundPosition:
                      "top left, top left, bottom left, bottom left, top right, top right, bottom right, bottom right",
                  }}
                />
                <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-4">
                  <button
                    type="button"
                    onClick={capturePhoto}
                    className="w-16 h-16 rounded-full gradient-bg neon-glow flex items-center justify-center text-2xl hover:scale-105 transition"
                  >
                    📸
                  </button>
                  <button
                    type="button"
                    onClick={stopCamera}
                    className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-lg hover:bg-white/20 transition"
                  >
                    ✕
                  </button>
                </div>
              </div>
            )}

            <div className="grid grid-cols-2 gap-3">
              {!cameraActive && !cameraError && (
                <button
                  type="button"
                  onClick={startCamera}
                  className="glass py-4 rounded-xl text-sm font-semibold hover:border-cyan-400/30 border border-white/5 transition-all flex items-center justify-center gap-2"
                >
                  📷 Open Camera
                </button>
              )}
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className={`glass py-4 rounded-xl text-sm font-semibold hover:border-purple-400/30 border border-white/5 transition-all flex items-center justify-center gap-2 ${cameraError || cameraActive ? "col-span-2" : ""}`}
              >
                📁 Upload Image
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileUpload}
                className="hidden"
              />
            </div>

            <div className="glass p-4 border border-white/5">
              <div className="flex items-center gap-3 mb-3">
                <button
                  type="button"
                  onClick={startVoice}
                  className={`w-10 h-10 rounded-full flex items-center justify-center transition ${isListening ? "bg-red-500 animate-pulse" : "gradient-bg"}`}
                >
                  🎙️
                </button>
                <div>
                  <p className="text-sm font-semibold">
                    {isListening ? "Listening..." : "Describe Symptoms"}
                  </p>
                  <p className="text-xs text-gray-400">
                    Speak in your selected language
                  </p>
                </div>
              </div>
              {voiceText && (
                <p className="text-sm text-gray-300 italic">
                  &ldquo;{voiceText}&rdquo;
                </p>
              )}
            </div>
          </motion.div>
        )}

        {(state === "capturing" || state === "analyzing") && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-4"
          >
            {capturedImage && (
              <div className="rounded-2xl overflow-hidden border border-cyan-400/20 relative">
                <img
                  src={capturedImage}
                  alt="Captured"
                  className="w-full aspect-video object-cover opacity-60"
                />
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
                  <div className="scan-ring w-24 h-24 flex items-center justify-center">
                    <div className="w-16 h-16 border-2 border-cyan-400/50 border-t-cyan-400 rounded-full animate-spin" />
                  </div>
                  <p className="text-cyan-400 font-semibold">
                    {state === "capturing"
                      ? "Reading image..."
                      : "AI analyzing..."}
                  </p>
                  <p className="text-gray-400 text-xs">
                    This takes 5-15 seconds
                  </p>
                </div>
              </div>
            )}
            <ScanResultSkeleton />
          </motion.div>
        )}

        {state === "error" && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass p-8 text-center border border-red-500/15"
          >
            <div className="text-5xl mb-4">⚠️</div>
            <h3 className="text-lg font-bold mb-2">Analysis Failed</h3>
            <p className="text-gray-400 text-sm mb-6">
              {errorMessage || "Please try again with a clearer image."}
            </p>
            <div className="flex gap-3 justify-center">
              <button
                type="button"
                onClick={reset}
                className="px-6 py-2.5 gradient-bg rounded-full text-sm font-semibold hover:opacity-90 transition"
              >
                Try Again
              </button>
              <a
                href="tel:112"
                className="px-6 py-2.5 bg-red-500/20 border border-red-500/30 rounded-full text-sm font-semibold text-red-400 hover:bg-red-500/30 transition"
              >
                Emergency
              </a>
            </div>
          </motion.div>
        )}

        {state === "done" && result && (
          <AnimatePresence>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-4"
            >
              {capturedImage && (
                <div className="rounded-2xl overflow-hidden border border-white/10">
                  <img
                    src={capturedImage}
                    alt="Scanned"
                    className="w-full aspect-video object-cover"
                  />
                </div>
              )}

              {!result.isValidSkinImage && (
                <div className="glass p-4 border border-amber-400/20">
                  <p className="text-amber-400 text-sm flex items-center gap-2">
                    <span>⚠️</span> This does not appear to be a skin image.
                    Please upload a clear photo of the affected skin area.
                  </p>
                </div>
              )}

              <div className="glass p-6 space-y-5">
                <div className="flex justify-between items-start">
                  <div>
                    <h2 className="text-2xl font-black">{result.condition}</h2>
                    <p className="text-gray-400 text-sm mt-1">
                      Detected condition
                    </p>
                  </div>
                  <span
                    className={`px-3 py-1.5 rounded-full text-sm font-semibold border ${SEVERITY_STYLES[result.severity] ?? SEVERITY_STYLES.Unknown}`}
                  >
                    {result.severity}
                  </span>
                </div>

                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-400">AI Confidence</span>
                    <span className="font-bold text-cyan-400">
                      {result.confidence}%
                    </span>
                  </div>
                  <div className="w-full bg-white/10 rounded-full h-2">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${result.confidence}%` }}
                      transition={{ duration: 1, ease: "easeOut" }}
                      className="h-2 rounded-full gradient-bg"
                    />
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-gray-300 mb-2">
                    AI Observation
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    {result.description}
                  </p>
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-gray-300 mb-3">
                    Recommendations
                  </h3>
                  <ul className="space-y-2">
                    {result.recommendations.map((rec, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2 text-sm text-gray-400"
                      >
                        <span className="text-cyan-400 mt-0.5">→</span>
                        {rec}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-4 bg-amber-400/5 border border-amber-400/20 rounded-xl">
                  <p className="text-amber-400/80 text-xs leading-relaxed">
                    ⚠️ {result.disclaimer}
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={reset}
                  className="flex-1 py-3 gradient-bg rounded-xl font-semibold text-sm hover:opacity-90 transition neon-glow"
                >
                  New Scan
                </button>
                <Link
                  href="/dashboard"
                  className="flex-1 py-3 glass border border-white/10 rounded-xl font-semibold text-sm hover:border-white/20 transition text-center"
                >
                  View History
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>
        )}
      </main>
    </div>
  );
}
