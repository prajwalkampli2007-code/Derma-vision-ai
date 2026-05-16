import { useState, useRef, useCallback } from "react";
import { analyzeSkinImage, ScanResult } from "@/lib/gemini";

export type ScanState = "idle" | "capturing" | "analyzing" | "done" | "error";

export function useScanner(language: string = "English") {
  const [state, setState] = useState<ScanState>("idle");
  const [result, setResult] = useState<ScanResult | null>(null);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string>("");
  const retryCountRef = useRef(0);

  const analyzeImage = useCallback(async (base64: string) => {
    setState("analyzing");
    setErrorMessage("");
    retryCountRef.current = 0;

    let scanResult: ScanResult | null = null;

    // Try up to 2 times before showing fallback
    while (retryCountRef.current < 2) {
      scanResult = await analyzeSkinImage(base64, language);
      if (!scanResult.error) break;
      retryCountRef.current++;
      if (retryCountRef.current < 2) {
        await new Promise(r => setTimeout(r, 1000));
      }
    }

    if (scanResult) {
      setResult(scanResult);
      setState(scanResult.error ? "error" : "done");
      if (scanResult.error) {
        setErrorMessage(scanResult.errorMessage || "Analysis failed. Please try again.");
      }
    }
  }, [language]);

  async function captureFromCamera(base64Image: string) {
    setCapturedImage(base64Image);
    await analyzeImage(base64Image);
  }

  async function uploadFromDevice(file: File) {
    if (!file.type.startsWith("image/")) {
      setErrorMessage("Please select an image file.");
      setState("error");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setErrorMessage("Image too large. Please use an image under 5MB.");
      setState("error");
      return;
    }

    setState("capturing");
    const reader = new FileReader();
    reader.onload = async (e) => {
      const base64 = (e.target?.result as string).split(",")[1];
      setCapturedImage(e.target?.result as string);
      await analyzeImage(base64);
    };
    reader.onerror = () => {
      setErrorMessage("Failed to read the image file. Please try again.");
      setState("error");
    };
    reader.readAsDataURL(file);
  }

  function reset() {
    setState("idle");
    setResult(null);
    setCapturedImage(null);
    setErrorMessage("");
    retryCountRef.current = 0;
  }

  return { state, result, capturedImage, errorMessage, captureFromCamera, uploadFromDevice, reset };
}