"use client";
import { useRef, useState, useCallback } from "react";
import { motion } from "framer-motion";

interface ScannerCameraProps {
  onCapture: (base64: string, previewUrl: string) => void;
  disabled?: boolean;
}

export default function ScannerCamera({ onCapture, disabled }: ScannerCameraProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const [active, setActive] = useState(false);
  const [error, setError] = useState("");
  const [capturing, setCapturing] = useState(false);

  async function startCamera() {
    setError("");
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment", width: { ideal: 1280 }, height: { ideal: 720 } } });
      streamRef.current = stream;
      if (videoRef.current) videoRef.current.srcObject = stream;
      setActive(true);
    } catch (err: unknown) {
      const name = err && typeof err === "object" && "name" in err ? String((err as { name: string }).name) : "";
      if (name === "NotAllowedError") setError("Camera permission denied. Please upload an image instead.");
      else if (name === "NotFoundError") setError("No camera found. Please upload an image instead.");
      else setError("Could not start camera. Please upload an image instead.");
    }
  }

  function stopCamera() {
    streamRef.current?.getTracks().forEach(t => t.stop());
    streamRef.current = null;
    setActive(false);
  }

  const capturePhoto = useCallback(() => {
    if (!videoRef.current || capturing) return;
    setCapturing(true);
    const canvas = document.createElement("canvas");
    canvas.width = videoRef.current.videoWidth || 640;
    canvas.height = videoRef.current.videoHeight || 480;
    const ctx = canvas.getContext("2d");
    if (!ctx) { setCapturing(false); return; }
    ctx.drawImage(videoRef.current, 0, 0);
    const previewUrl = canvas.toDataURL("image/jpeg", 0.85);
    const base64 = previewUrl.split(",")[1];
    stopCamera();
    setCapturing(false);
    onCapture(base64, previewUrl);
  }, [capturing, onCapture]);

  return (
    <div className="space-y-3">
      {!active && (
        <div className="glass flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-white/10 p-10 text-center">
          {error ? (
            <div className="space-y-2"><div className="text-4xl">📷</div><p className="text-sm text-red-400">{error}</p></div>
          ) : (
            <div className="space-y-3">
              <div className="scan-ring mx-auto flex h-20 w-20 items-center justify-center text-4xl">📷</div>
              <p className="font-semibold text-gray-300">Use Camera</p>
              <p className="text-xs text-gray-500">Point camera at the affected skin area</p>
            </div>
          )}
        </div>
      )}

      {active && (
        <div className="relative overflow-hidden rounded-2xl border border-cyan-400/20">
          <video ref={videoRef} autoPlay playsInline muted className="w-full object-cover" style={{ aspectRatio: "16/9" }} />
          <motion.div className="absolute left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-cyan-400 to-transparent opacity-70"
            animate={{ top: ["10%", "90%", "10%"] }} transition={{ duration: 3, repeat: Infinity, ease: "linear" }} />
          <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-4">
            <button onClick={capturePhoto} disabled={capturing || disabled}
              className="flex h-16 w-16 items-center justify-center rounded-full gradient-bg text-2xl shadow-lg transition hover:scale-105 disabled:opacity-50 neon-glow">
              {capturing ? <div className="h-6 w-6 animate-spin rounded-full border-2 border-white/30 border-t-white" /> : "📸"}
            </button>
            <button onClick={stopCamera} className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-lg transition hover:bg-white/20">✕</button>
          </div>
        </div>
      )}

      {!active && !error && (
        <button onClick={startCamera} disabled={disabled}
          className="w-full rounded-xl gradient-bg py-3 text-sm font-semibold transition hover:opacity-90 disabled:opacity-50">
          📷 Open Camera
        </button>
      )}
    </div>
  );
}
