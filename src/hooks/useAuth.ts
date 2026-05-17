"use client";
import { useState, useEffect } from "react";
import { getFirebaseAuth } from "@/lib/firebase";
import {
  signInWithEmailAndPassword, createUserWithEmailAndPassword,
  signInWithPopup, GoogleAuthProvider, signOut,
  sendPasswordResetEmail, onAuthStateChanged, updateProfile, User,
} from "firebase/auth";

function toFriendlyError(code: string): string {
  const map: Record<string, string> = {
    "auth/wrong-password": "Incorrect password.",
    "auth/user-not-found": "No account found with this email.",
    "auth/email-already-in-use": "Email already registered. Please log in.",
    "auth/weak-password": "Password must be at least 6 characters.",
    "auth/invalid-email": "Please enter a valid email address.",
    "auth/too-many-requests": "Too many attempts. Please wait.",
    "auth/network-request-failed": "No internet connection.",
    "auth/popup-closed-by-user": "Google sign-in was cancelled.",
    "auth/invalid-credential": "Invalid email or password.",
  };
  return map[code] || "Something went wrong. Please try again.";
}

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const auth = getFirebaseAuth();
    if (!auth) { setLoading(false); return; }
    const unsub = onAuthStateChanged(auth, (u) => { setUser(u); setLoading(false); }, () => setLoading(false));
    return unsub;
  }, []);

  function clearError() { setError(null); }

  async function loginWithEmail(email: string, password: string): Promise<boolean> {
    const auth = getFirebaseAuth();
    if (!auth) { setError("Firebase is not configured."); return false; }
    setError(null);
    try { await signInWithEmailAndPassword(auth, email, password); return true; }
    catch (err: unknown) {
      const code = err && typeof err === "object" && "code" in err ? String((err as { code: string }).code) : "";
      setError(toFriendlyError(code));
      return false;
    }
  }

  async function signupWithEmail(name: string, email: string, password: string): Promise<boolean> {
    const auth = getFirebaseAuth();
    if (!auth) { setError("Firebase is not configured."); return false; }
    setError(null);
    try {
      const cred = await createUserWithEmailAndPassword(auth, email, password);
      await updateProfile(cred.user, { displayName: name });
      return true;
    } catch (err: unknown) {
      const code = err && typeof err === "object" && "code" in err ? String((err as { code: string }).code) : "";
      setError(toFriendlyError(code));
      return false;
    }
  }

  async function loginWithGoogle(): Promise<boolean> {
    const auth = getFirebaseAuth();
    if (!auth) { setError("Firebase is not configured."); return false; }
    setError(null);
    try { await signInWithPopup(auth, new GoogleAuthProvider()); return true; }
    catch (err: unknown) {
      const code = err && typeof err === "object" && "code" in err ? String((err as { code: string }).code) : "";
      setError(toFriendlyError(code));
      return false;
    }
  }

  async function sendPasswordReset(email: string): Promise<boolean> {
    const auth = getFirebaseAuth();
    if (!auth) { setError("Firebase is not configured."); return false; }
    setError(null);
    try { await sendPasswordResetEmail(auth, email); return true; }
    catch (err: unknown) {
      const code = err && typeof err === "object" && "code" in err ? String((err as { code: string }).code) : "";
      setError(toFriendlyError(code));
      return false;
    }
  }

  async function logout(): Promise<void> {
    const auth = getFirebaseAuth();
    if (!auth) return;
    try { await signOut(auth); } catch { /* silent */ }
  }

  return { user, loading, error, clearError, loginWithEmail, signupWithEmail, loginWithGoogle, sendPasswordReset, logout };
}
