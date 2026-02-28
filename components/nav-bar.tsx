"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { Eye, EyeOff } from "lucide-react"
import Image from "next/image"

export function NavBar({
  loreMode,
  onToggleLore,
}: {
  loreMode: boolean
  onToggleLore: () => void
}) {
  const { scrollY } = useScroll()
  const bgOpacity = useTransform(scrollY, [0, 200], [0, 0.9])
  const borderOpacity = useTransform(scrollY, [0, 200], [0, 1])

  return (
    <motion.nav
      className="fixed top-0 left-0 right-0 flex items-center justify-between px-6 md:px-10 py-4"
      style={{ zIndex: 40 }}
    >
      {/* Background */}
      <motion.div
        className="absolute inset-0"
        style={{
          background: "oklch(0.08 0.01 260)",
          opacity: bgOpacity,
          backdropFilter: "blur(20px)",
        }}
      />
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-px"
        style={{
          background: "oklch(0.22 0.03 260)",
          opacity: borderOpacity,
        }}
      />

      {/* Logo */}
      <div className="relative flex items-center gap-3">
        <Image
          src="/images/logo.jpg.png"
          alt="MCU Logo"
          width={85}
          height={40}
          className="rounded"
          priority
        />
        <span className="text-base md:text-lg font-serif font-bold tracking-widest text-foreground hidden md:block" style={{ color: "var(--marvel-red)", textShadow: "0 0 10px oklch(0.6 0.22 25 / 0.3)" }}>
          
        </span>
      </div>

      {/* Nav links */}
      <div className="relative flex items-center gap-6 md:gap-8">
        <motion.a href="#characters" className="text-xs md:text-sm tracking-widest uppercase text-white font-serif font-semibold hidden md:block cursor-pointer" style={{ textDecoration: "none", textShadow: "0 0 10px rgba(255, 255, 255, 0.5)" }} whileHover={{ scale: 1.1, color: "var(--marvel-red)", textShadow: "0 0 20px rgba(255, 100, 100, 0.8)" }} transition={{ duration: 0.3 }}>
          Characters
        </motion.a>
        <motion.a href="#timeline" className="text-xs md:text-sm tracking-widest uppercase text-white font-serif font-semibold hidden md:block cursor-pointer" style={{ textDecoration: "none", textShadow: "0 0 10px rgba(255, 255, 255, 0.5)" }} whileHover={{ scale: 1.1, color: "var(--marvel-red)", textShadow: "0 0 20px rgba(255, 100, 100, 0.8)" }} transition={{ duration: 0.3 }}>
          Timeline
        </motion.a>
        <motion.a href="#journey" className="text-xs md:text-sm tracking-widest uppercase text-white font-serif font-semibold hidden md:block cursor-pointer" style={{ textDecoration: "none", textShadow: "0 0 10px rgba(255, 255, 255, 0.5)" }} whileHover={{ scale: 1.1, color: "var(--marvel-red)", textShadow: "0 0 20px rgba(255, 100, 100, 0.8)" }} transition={{ duration: 0.3 }}>
          Journey
        </motion.a>
        <motion.a href="#tracker" className="text-xs md:text-sm tracking-widest uppercase text-white font-serif font-semibold hidden md:block cursor-pointer" style={{ textDecoration: "none", textShadow: "0 0 10px rgba(255, 255, 255, 0.5)" }} whileHover={{ scale: 1.1, color: "var(--marvel-red)", textShadow: "0 0 20px rgba(255, 100, 100, 0.8)" }} transition={{ duration: 0.3 }}>
          Tracker
        </motion.a>

        {/* Lore mode toggle */}
        <motion.button
          className="flex items-center gap-2 px-4 py-2 rounded-full text-xs md:text-sm font-serif font-bold tracking-wider uppercase cursor-pointer"
          style={{
            background: loreMode ? "oklch(0.75 0.15 80 / 0.15)" : "var(--marvel-surface)",
            border: `1px solid ${loreMode ? "var(--marvel-gold)" : "oklch(0.22 0.03 260)"}`,
            color: "white",
            textShadow: "0 0 10px rgba(255, 255, 255, 0.5)",
          }}
          onClick={onToggleLore}
          whileHover={{ scale: 1.08, textShadow: "0 0 20px rgba(255, 255, 255, 0.8)" }}
          whileTap={{ scale: 0.95 }}
          aria-label={loreMode ? "Disable lore mode" : "Enable lore mode"}
        >
          {loreMode ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
          <span className="hidden md:inline">Lore</span>
        </motion.button>
      </div>
    </motion.nav>
  )
}
