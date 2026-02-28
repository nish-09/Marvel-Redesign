"use client"

import { motion } from "framer-motion"
import type { MultiverseTimeline } from "@/lib/mcu-data"

export function MultiverseToggle({
  timelines,
  activeTimeline,
  onSelect,
}: {
  timelines: MultiverseTimeline[]
  activeTimeline: string
  onSelect: (id: string) => void
}) {
  return (
    <div className="flex items-center justify-center gap-2 md:gap-4 px-4 flex-wrap">
      {timelines.map((timeline) => {
        const isActive = activeTimeline === timeline.id
        return (
          <motion.button
            key={timeline.id}
            className="relative px-5 py-2.5 rounded-full text-base md:text-lg font-sans tracking-wider uppercase cursor-pointer transition-all overflow-hidden"
            style={{
              background: isActive ? `${timeline.color}20` : "var(--marvel-surface)",
              border: `1px solid ${isActive ? timeline.color : "oklch(0.22 0.03 260)"}`,
              color: isActive ? timeline.color : "var(--muted-foreground)",
            }}
            onClick={() => onSelect(timeline.id)}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            layout
          >
            {/* Glitch flash on change */}
            {isActive && (
              <motion.div
                className="absolute inset-0"
                style={{
                  background: `linear-gradient(90deg, transparent, ${timeline.color}15, transparent)`,
                }}
                initial={{ x: "-100%" }}
                animate={{ x: "100%" }}
                transition={{ duration: 0.5 }}
              />
            )}
            <span className="relative flex items-center gap-2">
              <span
                className="w-2 h-2 rounded-full"
                style={{
                  background: timeline.color,
                  boxShadow: isActive ? `0 0 8px ${timeline.color}` : "none",
                }}
              />
              {timeline.name}
            </span>
          </motion.button>
        )
      })}
    </div>
  )
}
