"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "@/hooks/useAuth";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout } = useAuth();

  async function handleLogout() { await logout(); router.push("/login"); }

  const navLinks = [
    { href: "/dashboard", label: "Dashboard" },
    { href: "/scanner", label: "Scanner" },
    { href: "/hospitals", label: "Hospitals" },
  ];

  return (
    <nav className="relative z-50 border-b border-white/5 bg-[#0a0f1e]/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
        <Link href={user ? "/dashboard" : "/"} className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-full gradient-bg text-sm">🔬</div>
          <span className="gradient-text text-lg font-black">DermaVision AI</span>
        </Link>

        {user && (
          <div className="hidden items-center gap-6 md:flex">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href}
                className={`text-sm transition ${pathname === link.href ? "font-semibold text-cyan-400" : "text-gray-400 hover:text-white"}`}>
                {link.label}
              </Link>
            ))}
          </div>
        )}

        <div className="flex items-center gap-3">
          {user ? (
            <>
              <div className="hidden items-center gap-2 md:flex">
                <div className="flex h-8 w-8 items-center justify-center rounded-full gradient-bg text-xs font-bold">
                  {(user.displayName || user.email || "U")[0].toUpperCase()}
                </div>
                <span className="text-sm text-gray-300">{user.displayName || user.email?.split("@")[0] || "User"}</span>
              </div>
              <button onClick={handleLogout} className="rounded-full border border-white/10 px-4 py-1.5 text-sm text-gray-400 transition hover:border-red-400/30 hover:text-red-400">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link href="/login" className="text-sm text-gray-400 transition hover:text-white">Login</Link>
              <Link href="/signup" className="rounded-full gradient-bg px-4 py-2 text-sm font-semibold transition hover:opacity-90">Get Started</Link>
            </>
          )}
          {user && (
            <button onClick={() => setMenuOpen(!menuOpen)} className="ml-2 flex h-8 w-8 flex-col items-center justify-center gap-1.5 md:hidden">
              <span className={`block h-0.5 w-5 bg-white transition-all ${menuOpen ? "translate-y-2 rotate-45" : ""}`} />
              <span className={`block h-0.5 w-5 bg-white transition-all ${menuOpen ? "opacity-0" : ""}`} />
              <span className={`block h-0.5 w-5 bg-white transition-all ${menuOpen ? "-translate-y-2 -rotate-45" : ""}`} />
            </button>
          )}
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && user && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}
            className="border-t border-white/5 bg-[#0d1628] md:hidden">
            <div className="flex flex-col px-4 py-4 gap-1">
              {navLinks.map((link) => (
                <Link key={link.href} href={link.href} onClick={() => setMenuOpen(false)}
                  className={`rounded-xl px-4 py-3 text-sm transition ${pathname === link.href ? "bg-cyan-400/10 font-semibold text-cyan-400" : "text-gray-400 hover:bg-white/5 hover:text-white"}`}>
                  {link.label}
                </Link>
              ))}
              <button onClick={handleLogout} className="mt-2 rounded-xl px-4 py-3 text-left text-sm text-red-400 transition hover:bg-red-400/10">Logout</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

---

