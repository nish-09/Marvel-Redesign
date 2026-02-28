"use client"

import { motion, AnimatePresence } from "framer-motion"
import { useState } from "react"

const universeOptions = [
  { id: "sacred", label: "Sacred Timeline", description: "The canonical MCU experience", color: "var(--marvel-blue)" },
  { id: "what-if", label: "What If...?", description: "Alternate realities and possibilities", color: "var(--marvel-gold)" },
  { id: "villain", label: "Villain Ascendant", description: "View the MCU through antagonists", color: "var(--marvel-red)" },
]

export function CinematicEntry({ onEnter }: { onEnter: (universe: string) => void }) {
  const [hoveredUniverse, setHoveredUniverse] = useState<string | null>(null)
  const [selectedUniverse, setSelectedUniverse] = useState<string | null>(null)

  const handleSelect = (id: string) => {
    setSelectedUniverse(id)
    setTimeout(() => onEnter(id), 1200)
  }

  return (
    <AnimatePresence>
      {!selectedUniverse ? (
        <motion.div
          className="fixed inset-0 flex flex-col items-center justify-center overflow-hidden"
          style={{
            zIndex: 50,
            background: "linear-gradient(rgba(0,0,0,0.8), rgba(0,0,0,0.3)), url('/images/21936.jpg') center/cover no-repeat",
          }}
          exit={{ opacity: 0, scale: 0.8 }}
          transition={{ duration: 2, ease: [0.23, 1, 0.32, 1] }}
        >
          {/* Background energy effect */}
          <div
            className="absolute inset-0 opacity-20"
            style={{
              background: `radial-gradient(ellipse at center, oklch(0.55 0.18 250 / 0.15) 0%, transparent 70%)`,
            }}
          />

          {/* Scanline effect */}
          <div
            className="absolute inset-0 pointer-events-none opacity-5"
            style={{
              backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 2px, oklch(0.95 0 0 / 0.03) 2px, oklch(0.95 0 0 / 0.03) 4px)",
            }}
          />

          {/* Title */}
          <motion.div
            className="relative text-center mb-16 px-4"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 2, ease: [0.23, 1, 0.32, 1] }}
          >
            <motion.p
              className="text-xs tracking-[0.5em] uppercase text-white mb-4 font-sans"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              Welcome to the Cinematic Universe
            </motion.p>
            <h1 className="text-7xl md:text-9xl lg:text-[6rem] font-serif font-extrabold tracking-tight text-foreground text-glow text-glow-strong">
              MARVEL
            </h1>
            <motion.div
              className="h-px mx-auto mt-6"
              style={{ background: "linear-gradient(90deg, transparent, var(--marvel-red), transparent)" }}
              initial={{ width: 0 }}
              animate={{ width: 300 }}
              transition={{ delay: 0.6, duration: 2 }}
            />
            <motion.p
              className="mt-6 text-sm md:text-base text-white max-w-md mx-auto leading-relaxed"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
            >
              Choose your timeline. Enter the Marvel Cinematic Universe
              like never before.
            </motion.p>
          </motion.div>

          {/* Universe options */}
          <motion.div
            className="relative flex flex-col md:flex-row items-center gap-6 md:gap-8 px-4"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 1.5 }}
          >
            {universeOptions.map((universe, index) => (
              <motion.button
                key={universe.id}
                className="group relative w-72 md:w-64 h-56 overflow-hidden rounded-lg cursor-pointer flex items-center justify-center"
                style={{
                  background: "var(--marvel-surface)",
                  border: `1px solid ${
                    hoveredUniverse === universe.id
                      ? universe.color
                      : "oklch(0.22 0.03 260)"
                  }`,
                  transition: "border-color 0.3s ease",
                }}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 + index * 0.15 }}
                onMouseEnter={() => setHoveredUniverse(universe.id)}
                onMouseLeave={() => setHoveredUniverse(null)}
                onClick={() => handleSelect(universe.id)}
                whileHover={{ scale: 1.03, y: -5 }}
                whileTap={{ scale: 0.97 }}
              >
                <div className="relative p-8 text-center">
                  {/* Portal icon */}
                  <div className="mx-auto mb-4 relative" style={{ width: 60, height: 60 }}>
                    <motion.div
                      className="absolute inset-0 rounded-full"
                      style={{
                        border: `2px solid ${universe.color}`,
                        boxShadow: `0 0 15px ${universe.color}40`,
                      }}
                      animate={{ rotate: 360 }}
                      transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                    />
                    <div
                      className="absolute inset-2 rounded-full"
                      style={{
                        background: `radial-gradient(circle, ${universe.color}30, transparent)`,
                      }}
                    />
                  </div>
                  <h3 className="font-sans text-base md:text-lg tracking-widest uppercase text-foreground mb-2">
                    {universe.label}
                  </h3>
                  <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                    {universe.description}
                  </p>
                </div>
              </motion.button>
            ))}
          </motion.div>

          {/* Bottom hint */}
          <motion.p
            className="absolute bottom-8 text-xs tracking-[0.3em] uppercase text-muted-foreground/50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
          >
          </motion.p>
        </motion.div>
      ) : (
        /* Portal transition when selected */
        <motion.div
          className="fixed inset-0 flex items-center justify-center"
          style={{
            zIndex: 60,
            background: "linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url('/images/21936.jpg') center/cover no-repeat",
          }}
          initial={{ opacity: 1 }}
          animate={{ opacity: 0 }}
          transition={{ delay: 0.8, duration: 0.4 }}
        >
          <motion.div
            className="rounded-full"
            style={{
              width: 10,
              height: 10,
              background: universeOptions.find((u) => u.id === selectedUniverse)?.color,
              boxShadow: `0 0 60px ${universeOptions.find((u) => u.id === selectedUniverse)?.color}`,
            }}
            animate={{ scale: [1, 200] }}
            transition={{ duration: 1.2, ease: [0.23, 1, 0.32, 1] }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  )
}
