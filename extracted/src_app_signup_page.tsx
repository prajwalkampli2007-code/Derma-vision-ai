"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";

function PasswordStrength({ password }: { password: string }) {
  const strength = password.length === 0 ? 0 : password.length < 6 ? 1 : password.length < 10 ? 2 : /[A-Z]/.test(password) && /[0-9]/.test(password) ? 4 : 3;
  const labels = ["", "Weak", "Fair", "Good", "Strong"];
  const colors = ["", "bg-red-500", "bg-amber-500", "bg-yellow-400", "bg-emerald-500"];
  return password.length > 0 ? (
    <div className="mt-2">
      <div className="flex gap-1 mb-1">
        {[1, 2, 3, 4].map(i => (
          <div key={i} className={`h-1 flex-1 rounded-full transition-all duration-300 ${i <= strength ? colors[strength] : "bg-white/10"}`} />
        ))}
      </div>
      <span className="text-xs text-gray-400">{labels[strength]}</span>
    </div>
  ) : null;
}

export default function SignupPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [loading, setLoading] = useState(false);
  const [localError, setLocalError] = useState("");
  const router = useRouter();
  const { signupWithEmail, loginWithGoogle, error: authError } = useAuth();

  async function handleSignup() {
    if (!name || !email || !password || !confirm) { setLocalError("Please fill all fields."); return; }
    if (password !== confirm) { setLocalError("Passwords do not match."); return; }
    if (password.length < 6) { setLocalError("Password must be at least 6 characters."); return; }
    setLoading(true); setLocalError("");
    const success = await signupWithEmail(name, email, password);
    if (success) router.push("/dashboard");
    else setLocalError(authError || "Signup failed.");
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
    <div className="min-h-screen bg-[#0a0f1e] flex items-center justify-center px-4 py-12 relative overflow-hidden">
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-1/4 right-1/4 w-80 h-80 bg-purple-500/8 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-1/4 w-80 h-80 bg-cyan-600/8 rounded-full blur-3xl" />
      </div>

      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
        className="w-full max-w-md relative z-10">
        <div className="text-center mb-8">
          <div className="w-16 h-16 gradient-bg rounded-2xl flex items-center justify-center text-3xl mx-auto mb-4 neon-glow">🔬</div>
          <h1 className="text-2xl font-black gradient-text">DermaVision AI</h1>
          <p className="text-gray-400 text-sm mt-1">Create your account</p>
        </div>

        <div className="glass-strong p-8">
          {error && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
              className="mb-4 p-3 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-sm text-center">{error}</motion.div>
          )}

          <div className="space-y-4">
            <div>
              <label className="block text-xs text-gray-400 mb-1.5 ml-1">Full Name</label>
              <input type="text" value={name} onChange={e => setName(e.target.value)} placeholder="Your Name"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400/50 transition-all" />
            </div>
            <div>
              <label className="block text-xs text-gray-400 mb-1.5 ml-1">Email</label>
              <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400/50 transition-all" />
            </div>
            <div>
              <label className="block text-xs text-gray-400 mb-1.5 ml-1">Password</label>
              <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Min 6 characters"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400/50 transition-all" />
              <PasswordStrength password={password} />
            </div>
            <div>
              <label className="block text-xs text-gray-400 mb-1.5 ml-1">Confirm Password</label>
              <input type="password" value={confirm} onChange={e => setConfirm(e.target.value)} placeholder="Repeat password"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400/50 transition-all" />
            </div>

            <button onClick={handleSignup} disabled={loading}
              className="w-full py-3 gradient-bg rounded-xl font-semibold text-sm hover:opacity-90 disabled:opacity-50 transition-all neon-glow flex items-center justify-center gap-2">
              {loading ? <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Creating account...</> : "Create Account"}
            </button>

            <div className="relative my-2">
              <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-white/10" /></div>
              <div className="relative text-center"><span className="text-xs text-gray-500 bg-[#0d1628] px-3">or</span></div>
            </div>

            <button onClick={handleGoogle} disabled={loading}
              className="w-full py-3 bg-white/5 border border-white/10 rounded-xl font-semibold text-sm hover:bg-white/10 transition-all flex items-center justify-center gap-3">
              <span className="text-base font-bold text-blue-400">G</span> Sign up with Google
            </button>
          </div>

          <p className="text-center text-sm text-gray-400 mt-6">
            Already have an account? <Link href="/login" className="text-cyan-400 hover:text-cyan-300 font-semibold">Login</Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}

---

