"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [localError, setLocalError] = useState("");
  const router = useRouter();
  const { loginWithEmail, loginWithGoogle, error: authError } = useAuth();

  async function handleLogin() {
    if (!email || !password) { setLocalError("Please fill in all fields."); return; }
    setLoading(true); setLocalError("");
    const success = await loginWithEmail(email, password);
    if (success) router.push("/dashboard");
    else setLocalError(authError || "Login failed.");
    setLoading(false);
  }

  async function handleGoogle() {
    setLoading(true); setLocalError("");
    const success = await loginWithGoogle();
    if (success) router.push("/dashboard");
    else setLocalError(authError || "Google sign-in failed.");
    setLoading(false);
  }

  const error = localError || authError;

  return (
    <div className="min-h-screen bg-[#0a0f1e] flex items-center justify-center px-4 relative overflow-hidden">
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-80 h-80 bg-cyan-500/8 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-purple-600/8 rounded-full blur-3xl" />
      </div>

      <motion.div initial={{ opacity: 0, y: 30, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.6 }}
        className="w-full max-w-md relative z-10">
        <div className="text-center mb-8">
          <div className="w-16 h-16 gradient-bg rounded-2xl flex items-center justify-center text-3xl mx-auto mb-4 neon-glow">🔬</div>
          <h1 className="text-2xl font-black gradient-text">DermaVision AI</h1>
          <p className="text-gray-400 text-sm mt-1">Welcome back</p>
        </div>

        <div className="glass-strong p-8">
          <h2 className="text-xl font-bold mb-6 text-center">Sign In</h2>
          {error && (
            <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
              className="mb-4 p-3 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-sm text-center">{error}</motion.div>
          )}

          <div className="space-y-4">
            <div>
              <label className="block text-xs text-gray-400 mb-1.5 ml-1">Email Address</label>
              <input type="email" value={email} onChange={e => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400/50 transition-all" />
            </div>
            <div>
              <label className="block text-xs text-gray-400 mb-1.5 ml-1">Password</label>
              <div className="relative">
                <input type={showPassword ? "text" : "password"} value={password} onChange={e => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 pr-12 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400/50 transition-all" />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white text-xs">
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>
            <div className="flex justify-end">
              <Link href="/forgot-password" className="text-xs text-cyan-400 hover:text-cyan-300 transition-colors">Forgot password?</Link>
            </div>

            <button onClick={handleLogin} disabled={loading}
              className="w-full py-3 gradient-bg rounded-xl font-semibold text-sm hover:opacity-90 disabled:opacity-50 transition-all neon-glow flex items-center justify-center gap-2">
              {loading ? <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Signing in...</> : "Sign In"}
            </button>

            <div className="relative my-2">
              <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-white/10" /></div>
              <div className="relative text-center"><span className="text-xs text-gray-500 bg-[#0d1628] px-3">or</span></div>
            </div>

            <button onClick={handleGoogle} disabled={loading}
              className="w-full py-3 bg-white/5 border border-white/10 rounded-xl font-semibold text-sm hover:bg-white/10 transition-all flex items-center justify-center gap-3">
              <span className="text-base font-bold text-blue-400">G</span> Continue with Google
            </button>
          </div>

          <p className="text-center text-sm text-gray-400 mt-6">
            No account? <Link href="/signup" className="text-cyan-400 hover:text-cyan-300 font-semibold transition-colors">Sign up free</Link>
          </p>
        </div>

        <p className="text-center text-xs text-gray-600 mt-6">By signing in you agree this is a preliminary tool only.</p>
      </motion.div>
    </div>
  );
}

---

