import { initializeApp, getApps, getApp, type FirebaseApp } from "firebase/app";
import { getAuth, type Auth } from "firebase/auth";
import { getFirestore, collection, addDoc, getDocs, query, where, orderBy, limit, type Firestore } from "firebase/firestore";
import type { ScanRecord } from "@/types";

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

function hasValidConfig(): boolean {
  return Boolean(firebaseConfig.apiKey && firebaseConfig.authDomain && firebaseConfig.projectId);
}

let app: FirebaseApp | undefined;
let authInstance: Auth | undefined;
let dbInstance: Firestore | undefined;

function initClientFirebase(): void {
  if (typeof window === "undefined" || app) return;
  if (!hasValidConfig()) return;
  app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();
  authInstance = getAuth(app);
  dbInstance = getFirestore(app);
}

export function getFirebaseAuth(): Auth | null {
  initClientFirebase();
  return authInstance ?? null;
}

export function getFirebaseDb(): Firestore | null {
  initClientFirebase();
  return dbInstance ?? null;
}

export async function saveScanResult(userId: string, scanData: {
  condition: string; confidence: number; severity: string;
  description: string; recommendations: string[]; language: string; thumbnail?: string;
}): Promise<boolean> {
  const db = getFirebaseDb();
  if (!db) return false;
  try {
    await addDoc(collection(db, "scans"), {
      userId,
      ...scanData,
      thumbnail: scanData.thumbnail || "",
      disclaimer: "Preliminary AI analysis only. Please consult a medical professional.",
      createdAt: new Date().toISOString(),
    });
    return true;
  } catch (error) {
    console.error("Save failed:", error);
    return false;
  }
}

export async function getUserScans(userId: string): Promise<ScanRecord[]> {
  const db = getFirebaseDb();
  if (!db) return [];
  try {
    const q = query(
      collection(db, "scans"),
      where("userId", "==", userId),
      orderBy("createdAt", "desc"),
      limit(20)
    );
    const snapshot = await getDocs(q);
    return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() } as ScanRecord));
  } catch (error) {
    console.error("Failed to load scans:", error);
    return [];
  }
}
