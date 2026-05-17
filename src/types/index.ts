export interface ScanResult {
  condition: string;
  confidence: number;
  severity: "Mild" | "Moderate" | "Severe" | "Unknown";
  description: string;
  recommendations: string[];
  disclaimer: string;
  isValidSkinImage: boolean;
  error?: boolean;
  errorMessage?: string;
}

export interface ScanRecord {
  id: string;
  userId: string;
  condition: string;
  confidence: number;
  severity: string;
  description: string;
  recommendations: string[];
  language: string;
  thumbnail?: string;
  disclaimer: string;
  createdAt: string;
}

export interface Hospital {
  id: string;
  name: string;
  address: string;
  lat: number;
  lon: number;
  distance: string;
  phone: string;
  type: string;
}

export type ScanState = "idle" | "capturing" | "analyzing" | "done" | "error";

export type Language = "English" | "Hindi" | "Kannada" | "Tamil" | "Telugu" | "Malayalam" | "Spanish" | "French" | "Arabic";
