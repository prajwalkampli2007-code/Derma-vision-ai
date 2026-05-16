"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const features = [
  {
    icon: "🔬",
    title: "AI Skin Analysis",
    desc: "Advanced Gemini AI analyzes skin conditions with preliminary insights.",
  },
  {
    icon: "🌐",
    title: "9 Languages",
    desc: "Full multilingual support including Hindi, Tamil, Kannada and more.",
  },
  {
    icon: "📊",
    title: "Scan History",
    desc: "Track your skin health journey with detailed scan timelines.",
  },
  {
    icon: "🏥",
    title: "Nearby Hospitals",
    desc: "Find dermatologists and hospitals near you instantly.",
  },
  {
    icon: "🎙️",
    title: "Voice Input",
    desc: "Describe symptoms by voice for hands-free experience.",
  },
  {
    icon: "🔔",
    title: "Emergency Alerts",
    desc: "Get instant alerts when severe conditions are detected.",
  },
];

export default function LandingPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#0a0f1e] text-white">
      {/* Animated background blobs */}
      <motion.div
        className="pointer-events-none fixed inset-0"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        aria-hidden
      >
        <motion.div
          className="absolute left-1/4 top-20 h-96 w-96 rounded-full bg-[#00d4ff]/10 blur-3xl"
          animate={{ scale: [1, 1.08, 1], opacity: [0.5, 0.8, 0.5] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-20 right-1/4 h-96 w-96 rounded-full bg-[#7c3aed]/10 blur-3xl"
          animate={{ scale: [1, 1.1, 1], opacity: [0.4, 0.75, 0.4] }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1,
          }}
        />
        {Array.from({ length: 24 }, (_, i) => (
          <span
            key={i}
            className="particle"
            style={
              {
                left: `${(i * 13 + 7) % 98}%`,
                top: `${(i * 19 + 11) % 95}%`,
                width: 2 + (i % 4),
                height: 2 + (i % 4),
                "--delay": `${((i * 0.43) % 6).toFixed(2)}s`,
                "--duration": `${5 + (i % 7)}s`,
              } as React.CSSProperties
            }
          />
        ))}
      </motion.div>

      {/* Navbar */}
      <nav className="relative z-10 flex items-center justify-between border-b border-white/10 px-4 py-4 sm:px-6">
        <span className="gradient-text text-lg font-bold sm:text-xl">
          DermaVision AI
        </span>
        <motion.div
          className="flex items-center gap-2 sm:gap-4"
          initial={{ opacity: 0, x: 12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Link
            href="/login"
            className="px-3 py-2 text-sm text-[#00d4ff] transition hover:text-white sm:px-4"
          >
            Login
          </Link>
          <Link
            href="/signup"
            className="rounded-full bg-[#00d4ff] px-3 py-2 text-sm font-medium text-[#0a0f1e] transition hover:bg-[#33ddff] sm:px-4"
          >
            Get Started
          </Link>
        </motion.div>
      </nav>

      {/* Hero */}
      <section className="relative z-10 flex flex-col items-center justify-center px-4 py-16 text-center sm:px-6 sm:py-24">
        <motion.div
          className="glass hero-glass max-w-3xl rounded-3xl px-6 py-10 sm:px-10 sm:py-12"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="mb-6 inline-block rounded-full border border-[#00d4ff]/30 bg-[#00d4ff]/10 px-4 py-1 text-xs text-[#00d4ff]">
            Powered by Gemini AI
          </div>
          <h1 className="mb-6 text-4xl font-black leading-tight md:text-7xl">
            AI-Powered
            <br />
            <span className="gradient-text">Skin Analysis</span>
          </h1>
          <p className="mx-auto mb-10 max-w-xl text-base text-gray-400 sm:text-lg">
            Preliminary skin condition detection powered by Gemini AI. Always
            consult a medical professional.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/signup"
              className="rounded-full bg-gradient-to-r from-[#00d4ff] to-[#7c3aed] px-8 py-3 font-semibold transition hover:scale-105"
            >
              Start Free Scan
            </Link>
            <Link
              href="#features"
              className="rounded-full border border-white/20 px-8 py-3 transition hover:border-[#00d4ff]"
            >
              Learn More
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Features */}
      <section
        id="features"
        className="relative z-10 mx-auto max-w-6xl px-4 py-16 sm:px-6"
      >
        <motion.h2
          className="mb-12 text-center text-2xl font-bold sm:text-3xl"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          Why <span className="gradient-text">DermaVision AI</span>
        </motion.h2>
        <motion.div
          className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.1 } },
          }}
        >
          {features.map((f) => (
            <motion.div
              key={f.title}
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0 },
              }}
              transition={{ duration: 0.45 }}
              className="glass neon-glow rounded-2xl p-6 transition"
            >
              <motion.div
                className="mb-3 text-3xl"
                whileHover={{ scale: 1.1 }}
                transition={{ type: "spring", stiffness: 400 }}
              >
                {f.icon}
              </motion.div>
              <h3 className="mb-2 text-lg font-semibold">{f.title}</h3>
              <p className="text-sm text-gray-400">{f.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/10 py-8 text-center text-sm text-gray-500">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p>
            Not a medical diagnosis tool. Always consult a qualified
            dermatologist.
          </p>
          <p className="mt-2">
            © {new Date().getFullYear()} DermaVision AI. All rights reserved.
          </p>
        </motion.div>
      </footer>
    </main>
  );
}
