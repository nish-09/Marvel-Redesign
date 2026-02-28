"use client"

import { motion, AnimatePresence } from "framer-motion"
import { useEffect, useState } from "react"

export function PortalLoader({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0)
  const [phase, setPhase] = useState<"opening" | "stabilizing" | "entering">("opening")

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval)
          return 100
        }
        return prev + 1.5
      })
    }, 195)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    if (progress > 33 && progress <= 66) setPhase("stabilizing")
    else if (progress > 66) setPhase("entering")
    if (progress >= 100) {
      const timeout = setTimeout(onComplete, 200)
      return () => clearTimeout(timeout)
    }
  }, [progress, onComplete])

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 flex flex-col items-center justify-center bg-background"
        style={{ zIndex: 100 }}
        exit={{ opacity: 0, scale: 1.5 }}
        transition={{ duration: 0.8, ease: "easeInOut" }}
      >
        {/* Video fullscreen background */}
        <video
          id="marvel_intro_portal"
          className="fixed inset-0 w-full h-full object-cover"
          src="/videos/marvel_intro.mp4"
          autoPlay
          muted
          playsInline
          preload="auto"
          style={{
            opacity: 0.8,
            zIndex: 0,
          }}
        />

        {/* Animated portal rings */}
        <div className="relative flex items-center justify-center z-10" style={{ width: 280, height: 280 }}>
          {/* Outer ring */}
          <motion.div
            className="absolute rounded-full border-2"
            style={{
              width: 280,
              height: 280,
              borderColor: "var(--marvel-red)",
              boxShadow: `0 0 30px oklch(0.6 0.22 25 / 0.3), inset 0 0 30px oklch(0.6 0.22 25 / 0.1)`,
            }}
            animate={{ rotate: 360 }}
            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
          />
          {/* Middle ring */}
          <motion.div
            className="absolute rounded-full border"
            style={{
              width: 220,
              height: 220,
              borderColor: "var(--marvel-blue)",
              boxShadow: `0 0 20px oklch(0.55 0.18 250 / 0.3)`,
            }}
            animate={{ rotate: -360 }}
            transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
          />
          {/* Inner ring */}
          <motion.div
            className="absolute rounded-full border"
            style={{
              width: 160,
              height: 160,
              borderColor: "var(--marvel-gold)",
              boxShadow: `0 0 15px oklch(0.75 0.15 80 / 0.3)`,
            }}
            animate={{ rotate: 360 }}
            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
          />
          {/* Center glow */}
          <motion.div
            className="absolute rounded-full"
            style={{
              width: 80,
              height: 80,
              background: `radial-gradient(circle, oklch(0.55 0.18 250 / 0.6) 0%, transparent 70%)`,
            }}
            animate={{
              scale: [1, 1.3, 1],
              opacity: [0.5, 0.9, 0.5],
            }}
            transition={{ duration: 2, repeat: Infinity }}
          />
          {/* Sparks */}
          {Array.from({ length: 12 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 rounded-full"
              style={{
                background: i % 2 === 0 ? "var(--marvel-red)" : "var(--marvel-blue)",
                boxShadow: `0 0 6px ${i % 2 === 0 ? 'oklch(0.6 0.22 25)' : 'oklch(0.55 0.18 250)'}`,
              }}
              animate={{
                x: [0, Math.cos((i * 30 * Math.PI) / 180) * 140],
                y: [0, Math.sin((i * 30 * Math.PI) / 180) * 140],
                opacity: [1, 0],
                scale: [1, 0.3],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                delay: i * 0.1,
                ease: "easeOut",
              }}
            />
          ))}
        </div>

        {/* Status text */}
        <motion.div
          className="mt-12 text-center relative z-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <p className="font-sans text-xs tracking-[0.3em] uppercase text-muted-foreground">
            {phase === "opening" && "Opening portal..."}
            {phase === "stabilizing" && "Stabilizing dimension..."}
            {phase === "entering" && "Entering the MCU..."}
          </p>
          {/* Progress bar */}
          <div className="mt-4 w-48 h-0.5 mx-auto overflow-hidden rounded-full" style={{ background: "var(--marvel-surface)" }}>
            <motion.div
              className="h-full rounded-full"
              style={{
                background: `linear-gradient(90deg, var(--marvel-blue), var(--marvel-red))`,
                width: `${progress}%`,
              }}
              transition={{ ease: "linear" }}
            />
          </div>
          <p className="mt-2 font-mono text-xs text-muted-foreground tabular-nums">
            {Math.round(progress)}%
          </p>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
