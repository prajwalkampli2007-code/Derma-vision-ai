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

const conditions = [
  "Acne", "Eczema", "Psoriasis", "Rosacea", "Rash", "Fungal Infection", "Allergic Reaction", 
  "Dry Skin", "Vitiligo", "Melasma", "Hives", "Contact Dermatitis", "Ringworm", 
  "Cold Sores", "Impetigo", "Scabies", "Shingles", "Chickenpox", "Warts", 
  "Skin Tags", "Moles", "Dandruff", "Hair Loss", "Stretch Marks", "Cellulite", 
  "Dark Spots", "Dark Circles", "Blackheads", "Whiteheads", "Large Pores", 
  "Oily Skin", "Sensitive Skin", "Combination Skin", "Athlete's Foot", "Jock Itch", 
  "Cradle Cap", "Diaper Rash", "Sunburn", "Heat Rash", "Prickly Heat", 
  "Lichen Planus", "Pityriasis Rosea", "Seborrheic Dermatitis", "Atopic Dermatitis", 
  "Nummular Eczema", "Dyshidrotic Eczema", "Plaque Psoriasis", "Guttate Psoriasis", 
  "Inverse Psoriasis", "Pustular Psoriasis", "Erythrodermic Psoriasis", "Acne Vulgaris", 
  "Acne Rosacea", "Cystic Acne", "Hormonal Acne", "Baby Acne", "Perioral Dermatitis", 
  "Folliculitis", "Boils", "Carbuncles", "Cellulitis", "Erysipelas", "Abscess", 
  "Pilonidal Cyst", "Hidradenitis Suppurativa", "Pemphigus Vulgaris", "Bullous Pemphigoid", 
  "Dermatitis Herpetiformis", "Linear IgA Disease", "Epidermolysis Bullosa", "Porphyria", 
  "Xerosis", "Ichthyosis", "Keratosis Pilaris", "Actinic Keratosis", "Seborrheic Keratosis", 
  "Warts (Common)", "Warts (Plantar)", "Warts (Flat)", "Warts (Genital)", "Molluscum Contagiosum"
];

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-[#0a0f1e] text-white overflow-hidden">
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-1/3 w-[500px] h-[500px] bg-cyan-500/8 rounded-full blur-3xl" style={{ animation: "float 8s ease-in-out infinite" }} />
        <div className="absolute bottom-0 right-1/3 w-[500px] h-[500px] bg-purple-600/8 rounded-full blur-3xl" style={{ animation: "float 10s ease-in-out infinite reverse" }} />
      </div>

      <motion.nav initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }} className="relative z-10 flex justify-between items-center px-6 md:px-12 py-5 border-b border-white/5">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full gradient-bg flex items-center justify-center text-sm">🔬</div>
          <span className="text-xl font-black gradient-text">DermaVision AI</span>
        </div>
        <div className="flex gap-3">
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}>
            <Link href="/login" className="px-5 py-2 text-sm text-gray-300 hover:text-white border border-white/10 hover:border-cyan-400/50 rounded-full transition-all duration-200">Login</Link>
          </motion.div>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}>
            <Link href="/signup" className="px-5 py-2 text-sm gradient-bg rounded-full font-semibold hover:opacity-90 transition-all duration-200 neon-glow">Get Started</Link>
          </motion.div>
        </div>
      </motion.nav>

      <LandingHero />

      <section id="features" className="relative z-10 px-6 md:px-12 py-20 max-w-6xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 30 }} 
          whileInView={{ opacity: 1, y: 0 }} 
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-black mb-4">Everything You Need</h2>
          <p className="text-gray-400">Built for reliability, designed for impact</p>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((f, i) => (
            <motion.div 
              key={i} 
              initial={{ opacity: 0, y: 40, scale: 0.9 }} 
              whileInView={{ opacity: 1, y: 0, scale: 1 }} 
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: i * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="glass p-6 hover:border-cyan-400/20 border border-white/5 transition-all duration-300 group cursor-default">
              <motion.div 
                animate={{ y: [0, -5, 0] }} 
                transition={{ duration: 3, repeat: Infinity, repeatDelay: i * 0.5, ease: "easeInOut" }}
                className="text-3xl mb-4">{f.icon}</motion.div>
              <h3 className="text-lg font-bold mb-2 group-hover:text-cyan-400 transition-colors">{f.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="relative z-10 px-6 py-16 max-w-4xl mx-auto text-center">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }} 
          whileInView={{ opacity: 1, y: 0 }} 
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-2xl font-bold mb-8">Supported Conditions</motion.h2>
        <div className="flex flex-wrap gap-3 justify-center">
          {conditions.map((c, i) => (
            <motion.span 
              key={i} 
              initial={{ opacity: 0, scale: 0.5, rotate: -5 }} 
              whileInView={{ opacity: 1, scale: 1, rotate: 0 }} 
              viewport={{ once: true }}
              transition={{ delay: i * 0.06, duration: 0.5, ease: [0.34, 1.56, 0.64, 1] }}
              whileHover={{ scale: 1.1, y: -3 }}
              className="px-4 py-2 glass border border-white/10 rounded-full text-sm text-gray-300 hover:border-cyan-400/40 hover:text-cyan-400 transition-all cursor-default">
              {c}
            </motion.span>
          ))}
        </div>
      </section>

      <motion.footer 
        initial={{ opacity: 0 }} 
        whileInView={{ opacity: 1 }} 
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-10 border-t border-white/5 text-center py-10 px-6">
        <div className="text-xl font-black gradient-text mb-2">DermaVision AI</div>
        <p className="text-gray-500 text-sm max-w-lg mx-auto">This application provides preliminary AI-powered skin analysis only and is not a substitute for professional medical diagnosis.</p>
        <p className="text-gray-600 text-xs mt-4">© 2025 DermaVision AI. All rights reserved.</p>
      </motion.footer>
    </main>
  );
}
