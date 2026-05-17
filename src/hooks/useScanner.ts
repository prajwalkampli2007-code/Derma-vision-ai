"use client";

import { useState, useRef, useCallback } from "react";
import { analyzeSkinImage } from "@/lib/gemini";
import { ScanResult } from "@/types/index";
import { getFirebaseAuth, saveScanResult } from "@/lib/firebase";
import { compressImageToThumbnail } from "@/lib/utils";

export type ScanState = "idle" | "capturing" | "analyzing" | "done" | "error";

export function useScanner(language: string = "English") {
  const [state, setState] = useState<ScanState>("idle");
  const [result, setResult] = useState<ScanResult | null>(null);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string>("");
  const retryCountRef = useRef(0);

  const analyzeImage = useCallback(async (base64: string, previewUrl: string) => {
    setState("analyzing");
    setErrorMessage("");
    retryCountRef.current = 0;
    let scanResult: ScanResult | null = null;
    while (retryCountRef.current < 2) {
      scanResult = await analyzeSkinImage(base64, language);
      if (!scanResult.error) break;
      retryCountRef.current++;
      if (retryCountRef.current < 2) await new Promise(r => setTimeout(r, 1000));
    }
    if (scanResult) {
      setResult(scanResult);
      setState(scanResult.error ? "error" : "done");
      if (scanResult.error) {
        setErrorMessage(scanResult.errorMessage || "Analysis failed. Please try again.");
      } else {
        const userId = getFirebaseAuth()?.currentUser?.uid;
        if (userId) {
          const thumbnail = previewUrl ? await compressImageToThumbnail(previewUrl) : "";
          saveScanResult(userId, {
            condition: scanResult.condition,
            confidence: scanResult.confidence,
            severity: scanResult.severity,
            description: scanResult.description,
            recommendations: scanResult.recommendations,
            language,
            thumbnail,
          });
        }
      }
    }
  }, [language]);

  async function captureFromCamera(base64: string, previewUrl: string) {
    setCapturedImage(previewUrl);
    await analyzeImage(base64, previewUrl);
  }

  async function uploadFromDevice(file: File) {
    if (!file.type.startsWith("image/")) { setErrorMessage("Please select an image file."); setState("error"); return; }
    if (file.size > 5 * 1024 * 1024) { setErrorMessage("Image too large. Use an image under 5MB."); setState("error"); return; }
    setState("capturing");
    const reader = new FileReader();
    reader.onload = async (e) => {
      const dataUrl = e.target?.result as string;
      const base64 = dataUrl.split(",")[1];
      setCapturedImage(dataUrl);
      await analyzeImage(base64, dataUrl);
    };
    reader.onerror = () => { setErrorMessage("Failed to read image. Please try again."); setState("error"); };
    reader.readAsDataURL(file);
  }

  function reset() { setState("idle"); setResult(null); setCapturedImage(null); setErrorMessage(""); retryCountRef.current = 0; }

  return { state, result, capturedImage, errorMessage, captureFromCamera, uploadFromDevice, reset };
}
