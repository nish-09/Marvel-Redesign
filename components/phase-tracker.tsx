"use client"

import { motion } from "framer-motion"
import { phases, timelineEvents } from "@/lib/mcu-data"
import { Check, Lock } from "lucide-react"

const infinityStones = [
  { name: "Space Stone", color: "oklch(0.55 0.18 250)", unlock: 6 },
  { name: "Mind Stone", color: "oklch(0.75 0.15 80)", unlock: 12 },
  { name: "Reality Stone", color: "oklch(0.6 0.22 25)", unlock: 18 },
  { name: "Time Stone", color: "oklch(0.6 0.2 160)", unlock: 22 },
  { name: "Power Stone", color: "oklch(0.5 0.2 300)", unlock: 26 },
  { name: "Soul Stone", color: "oklch(0.7 0.18 55)", unlock: 30 },
]

export function PhaseTracker({
  watchedFilms,
  onToggleFilm,
}: {
  watchedFilms: Set<string>
  onToggleFilm: (id: string) => void
}) {
  const totalWatched = watchedFilms.size
  const totalFilms = timelineEvents.length

  return (
    <section className="relative py-24 md:py-32 overflow-hidden">
      <div className="max-w-5xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.p
            className="text-xs tracking-[0.4em] uppercase text-muted-foreground mb-4 font-sans"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
          </motion.p>
          <motion.h2
            className="text-3xl md:text-5xl lg:text-6xl font-serif tracking-wider text-foreground"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            Phase Progress
          </motion.h2>
          <motion.div
            className="h-px mx-auto mt-6"
            style={{ background: "linear-gradient(90deg, transparent, var(--marvel-blue), transparent)" }}
            initial={{ width: 0 }}
            whileInView={{ width: 200 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 1 }}
          />
        </div>

        {/* Infinity Stone achievements */}
        <motion.div
          className="flex items-center justify-center gap-4 md:gap-6 mb-16 flex-wrap"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          {infinityStones.map((stone) => {
            const isUnlocked = totalWatched >= stone.unlock
            return (
              <motion.div
                key={stone.name}
                className="relative group flex flex-col items-center gap-2"
                whileHover={{ scale: 1.1 }}
              >
                <div
                  className="w-16 h-16 md:w-24 md:h-24 rounded-full flex items-center justify-center relative"
                  style={{
                    background: isUnlocked ? stone.color : "var(--marvel-surface)",
                    border: `2px solid ${isUnlocked ? stone.color : "oklch(0.22 0.03 260)"}`,
                    boxShadow: isUnlocked ? `0 0 20px ${stone.color}60, 0 0 40px ${stone.color}30` : "none",
                  }}
                >
                  {isUnlocked ? (
                    <motion.div
                      className="w-4 h-4 rounded-full"
                      style={{ background: "var(--foreground)" }}
                      animate={{ scale: [1, 1.3, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                  ) : (
                    <Lock className="w-5 h-5 text-muted-foreground" />
                  )}
                </div>
                <span className="text-sm md:text-base font-sans tracking-wider uppercase text-muted-foreground text-center font-semibold">
                  {stone.name}
                </span>
                {/* Tooltip */}
                <div className="absolute -top-12 left-1/2 -translate-x-1/2 px-3 py-2 rounded text-xs md:text-sm text-foreground whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity glass font-semibold">
                  {isUnlocked ? "Unlocked!" : `Watch ${stone.unlock - totalWatched} more`}
                </div>
              </motion.div>
            )
          })}
        </motion.div>

        {/* Overall progress */}
        <div className="mb-12 text-center">
          <p className="text-base md:text-lg text-muted-foreground mb-3 font-semibold">
            {totalWatched} of {totalFilms} entries watched
          </p>
          <div className="max-w-md mx-auto h-3 rounded-full overflow-hidden" style={{ background: "var(--marvel-surface)" }}>
            <motion.div
              className="h-full rounded-full"
              style={{ background: "linear-gradient(90deg, var(--marvel-blue), var(--marvel-red), var(--marvel-gold))" }}
              initial={{ width: 0 }}
              animate={{ width: `${(totalWatched / totalFilms) * 100}%` }}
              transition={{ duration: 1, ease: "easeOut" }}
            />
          </div>
        </div>

        {/* Phase breakdowns */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3 gap-8">
          {phases.map((phase) => {
            const phaseEvents = timelineEvents.filter((e) => e.phase === phase.number)
            const phaseWatched = phaseEvents.filter((e) => watchedFilms.has(e.id)).length
            const progress = phaseEvents.length > 0 ? (phaseWatched / phaseEvents.length) * 100 : 0

            return (
              <motion.div
                key={phase.number}
                className="rounded-xl p-8"
                style={{
                  background: "var(--marvel-surface)",
                  border: `1px solid oklch(0.22 0.03 260)`,
                }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                {/* Phase header */}
                <div className="flex items-center gap-3 mb-4">
                  <div
                    className="w-3 h-3 rounded-full"
                    style={{ background: phase.stoneColor, boxShadow: `0 0 8px ${phase.stoneColor}60` }}
                  />
                  <div>
                    <h3 className="text-lg md:text-xl font-sans tracking-wider text-foreground font-bold">{phase.name}</h3>
                    <p className="text-sm md:text-base text-muted-foreground font-medium">{phase.subtitle} &middot; {phase.years}</p>
                  </div>
                  <span className="ml-auto text-base md:text-lg font-mono text-muted-foreground tabular-nums font-semibold">
                    {phaseWatched}/{phaseEvents.length}
                  </span>
                </div>

                {/* Progress bar */}
                <div className="h-2 rounded-full mb-4" style={{ background: "oklch(0.18 0.02 260)" }}>
                  <motion.div
                    className="h-full rounded-full"
                    style={{ background: phase.stoneColor }}
                    initial={{ width: 0 }}
                    whileInView={{ width: `${progress}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                  />
                </div>

                {/* Film checklist */}
                <div className="flex flex-col gap-2">
                  {phaseEvents.map((event) => {
                    const isWatched = watchedFilms.has(event.id)
                    return (
                      <button
                        key={event.id}
                        className="flex items-center gap-2.5 text-left cursor-pointer group"
                        onClick={() => onToggleFilm(event.id)}
                      >
                        <div
                          className="w-4 h-4 rounded-sm flex-shrink-0 flex items-center justify-center transition-all"
                          style={{
                            background: isWatched ? phase.stoneColor : "transparent",
                            border: `1px solid ${isWatched ? phase.stoneColor : "oklch(0.3 0.03 260)"}`,
                          }}
                        >
                          {isWatched && <Check className="w-3 h-3 text-foreground" />}
                        </div>
                        <span
                          className="text-base md:text-lg transition-colors font-medium"
                          style={{
                            color: isWatched ? "var(--foreground)" : "var(--muted-foreground)",
                            textDecoration: isWatched ? "line-through" : "none",
                            textDecorationColor: `${phase.stoneColor}50`,
                          }}
                        >
                          {event.title}
                        </span>
                        <span className="ml-auto text-sm md:text-base font-mono text-muted-foreground/50 tabular-nums font-semibold">
                          {event.year}
                        </span>
                      </button>
                    )
                  })}
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
