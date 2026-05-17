"use client";
import { motion } from "framer-motion";
import Link from "next/link";

const stats = [
  { value: "100%", label: "Free to Use" },
];

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

export default function LandingHero() {
  return (
    <section className="relative z-10 flex flex-col items-center justify-center px-4 py-20 text-center sm:px-6 md:py-32">
      <motion.div 
        initial={{ opacity: 0, scale: 0.7, y: -20 }} 
        animate={{ opacity: 1, scale: 1, y: 0 }} 
        transition={{ delay: 0.1, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="mb-8 inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/5 px-4 py-2 text-xs text-cyan-400">
        <span className="h-2 w-2 animate-pulse rounded-full bg-cyan-400" />
        Powered by Gemini 1.5 Flash AI
      </motion.div>

      <motion.div variants={staggerContainer} initial="initial" animate="animate">
        <motion.h1 variants={fadeInUp} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mb-6 text-5xl font-black leading-none tracking-tight md:text-7xl lg:text-8xl">
          Skin Analysis<br /><span className="gradient-text">Reimagined</span>
        </motion.h1>

        <motion.p variants={fadeInUp} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mb-4 max-w-2xl text-base text-gray-400 sm:text-lg md:text-xl">
          AI-powered preliminary skin condition analysis in your language. Upload or scan your skin and get instant insights.
        </motion.p>

        <motion.p variants={fadeInUp} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-10 flex items-center justify-center gap-1.5 text-sm text-amber-400/70">
          <span>⚠️</span> Not a medical diagnosis tool. Always consult a dermatologist.
        </motion.p>

        <motion.div variants={fadeInUp} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mb-16 flex flex-wrap justify-center gap-4">
          <motion.div whileHover={{ scale: 1.05, y: -2 }} whileTap={{ scale: 0.98 }}>
            <Link href="/signup" className="rounded-full gradient-bg px-8 py-4 font-bold transition hover:opacity-90 neon-glow">
              Start Free Scan →
            </Link>
          </motion.div>
          <motion.div whileHover={{ scale: 1.02, y: -1 }} whileTap={{ scale: 0.98 }}>
            <Link href="#features" className="rounded-full border border-white/15 px-8 py-4 font-semibold transition hover:border-cyan-400/50 hover:bg-white/5">
              Explore Features
            </Link>
          </motion.div>
        </motion.div>

        <motion.div variants={fadeInUp} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mb-16 flex flex-wrap justify-center gap-8">
          {stats.map((s, i) => (
            <motion.div key={i} whileHover={{ scale: 1.1, y: -4 }} transition={{ duration: 0.3 }} className="text-center">
              <div className="gradient-text text-3xl font-black">{s.value}</div>
              <div className="mt-1 text-xs text-gray-500">{s.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, y: 50, scale: 0.9, rotateX: -10 }} 
        animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }} 
        transition={{ delay: 0.8, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="glass-strong w-full max-w-sm p-6 neon-glow">
        <div className="mb-4 flex items-center gap-3">
          <motion.div 
            animate={{ rotate: [0, 5, -5, 0] }} 
            transition={{ duration: 2, repeat: Infinity, repeatDelay: 3, ease: "easeInOut" }}
            className="scan-ring flex h-12 w-12 items-center justify-center text-2xl">🔬</motion.div>
          <div className="text-left">
            <div className="text-sm font-semibold text-cyan-400">AI Analysis Complete</div>
            <div className="text-xs text-gray-400">Preliminary result only</div>
          </div>
          <motion.div 
            whileHover={{ scale: 1.05 }}
            className="ml-auto rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-1 text-xs font-semibold text-emerald-400">Mild</motion.div>
        </div>
        <div className="space-y-2.5">
          <div className="flex justify-between text-sm"><span className="text-gray-400">Condition</span><span className="font-semibold">Acne</span></div>
          <div className="flex justify-between text-sm"><span className="text-gray-400">Confidence</span><span className="font-semibold text-cyan-400">87%</span></div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
            <motion.div initial={{ width: 0 }} animate={{ width: "87%" }} transition={{ delay: 1.3, duration: 1.2, ease: [0.34, 1.56, 0.64, 1] }}
              className="h-1.5 rounded-full gradient-bg" />
          </div>
        </div>
        <p className="mt-4 text-xs text-amber-400/60">⚠️ Preliminary AI analysis only. Consult a professional.</p>
      </motion.div>
    </section>
  );
}
