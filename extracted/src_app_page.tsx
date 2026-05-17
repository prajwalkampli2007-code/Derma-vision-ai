"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import LandingHero from "@/components/LandingHero";

const features = [
  { icon: "🔬", title: "AI Skin Analysis", desc: "Gemini 1.5 Flash analyzes your skin with preliminary insights in seconds." },
  { icon: "🌐", title: "9 Languages", desc: "English, Hindi, Kannada, Tamil, Telugu, Malayalam, Spanish, French, Arabic." },
  { icon: "📊", title: "Scan History", desc: "Track your skin health journey with a detailed timeline dashboard." },
  { icon: "🏥", title: "Nearby Hospitals", desc: "Find dermatologists near you using free OpenStreetMap." },
  { icon: "🎙️", title: "Voice Input", desc: "Describe your symptoms hands-free with Web Speech API." },
  { icon: "🛡️", title: "Always Safe", desc: "Every result includes a medical disclaimer. We never diagnose." },
];

const conditions = ["Acne", "Eczema", "Psoriasis", "Rosacea", "Rash", "Fungal Infection", "Allergic Reaction", "Dry Skin", "Vitiligo", "Melasma", "Hives", "Contact Dermatitis"];

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-[#0a0f1e] text-white overflow-hidden">
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-1/3 w-[500px] h-[500px] bg-cyan-500/8 rounded-full blur-3xl" style={{ animation: "float 8s ease-in-out infinite" }} />
        <div className="absolute bottom-0 right-1/3 w-[500px] h-[500px] bg-purple-600/8 rounded-full blur-3xl" style={{ animation: "float 10s ease-in-out infinite reverse" }} />
      </div>

      <nav className="relative z-10 flex justify-between items-center px-6 md:px-12 py-5 border-b border-white/5">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full gradient-bg flex items-center justify-center text-sm">🔬</div>
          <span className="text-xl font-black gradient-text">DermaVision AI</span>
        </div>
        <div className="flex gap-3">
          <Link href="/login" className="px-5 py-2 text-sm text-gray-300 hover:text-white border border-white/10 hover:border-cyan-400/50 rounded-full transition-all duration-200">Login</Link>
          <Link href="/signup" className="px-5 py-2 text-sm gradient-bg rounded-full font-semibold hover:opacity-90 transition-all duration-200 neon-glow">Get Started</Link>
        </div>
      </nav>

      <LandingHero />

      <section id="features" className="relative z-10 px-6 md:px-12 py-20 max-w-6xl mx-auto">
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-black mb-4">Everything You Need</h2>
          <p className="text-gray-400">Built for reliability, designed for impact</p>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((f, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
              className="glass p-6 hover:border-cyan-400/20 border border-white/5 transition-all duration-300 group">
              <div className="text-3xl mb-4">{f.icon}</div>
              <h3 className="text-lg font-bold mb-2 group-hover:text-cyan-400 transition-colors">{f.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="relative z-10 px-6 py-16 max-w-4xl mx-auto text-center">
        <h2 className="text-2xl font-bold mb-8">Supported Conditions</h2>
        <div className="flex flex-wrap gap-3 justify-center">
          {conditions.map((c, i) => (
            <motion.span key={i} initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.05 }}
              className="px-4 py-2 glass border border-white/10 rounded-full text-sm text-gray-300 hover:border-cyan-400/40 hover:text-cyan-400 transition-all cursor-default">
              {c}
            </motion.span>
          ))}
        </div>
      </section>

      <footer className="relative z-10 border-t border-white/5 text-center py-10 px-6">
        <div className="text-xl font-black gradient-text mb-2">DermaVision AI</div>
        <p className="text-gray-500 text-sm max-w-lg mx-auto">This application provides preliminary AI-powered skin analysis only and is not a substitute for professional medical diagnosis.</p>
        <p className="text-gray-600 text-xs mt-4">© 2025 DermaVision AI. All rights reserved.</p>
      </footer>
    </main>
  );
}

---

