"use client"

import { motion, AnimatePresence } from "framer-motion"
import { useState, useRef } from "react"
import type { MCUEvent } from "@/lib/mcu-data"
import { phases } from "@/lib/mcu-data"
import { ChevronLeft, ChevronRight, Film, Tv, BookOpen, Eye } from "lucide-react"

function getPhaseColor(phase: number) {
  return phases.find((p) => p.number === phase)?.stoneColor ?? "oklch(0.55 0.18 250)"
}

export function InteractiveTimeline({
  events,
  loreMode,
  timelineColor,
}: {
  events: MCUEvent[]
  loreMode: boolean
  timelineColor: string
}) {
  const [selectedEvent, setSelectedEvent] = useState<MCUEvent | null>(null)
  const [activePhase, setActivePhase] = useState<number | null>(null)
  const scrollRef = useRef<HTMLDivElement>(null)

  const filteredEvents = activePhase ? events.filter((e) => e.phase === activePhase) : events

  const scrollTimeline = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const amount = 400
      scrollRef.current.scrollBy({
        left: direction === "left" ? -amount : amount,
        behavior: "smooth",
      })
    }
  }

  return (
    <section className="relative py-24 md:py-32 overflow-hidden">
      {/* Section header */}
      <div className="text-center mb-12 md:mb-16 px-4">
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
          The Timeline
        </motion.h2>
        <motion.div
          className="h-px mx-auto mt-6"
          style={{ background: `linear-gradient(90deg, transparent, ${timelineColor}, transparent)` }}
          initial={{ width: 0 }}
          whileInView={{ width: 200 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 1 }}
        />
      </div>

      {/* Phase filters */}
      <div className="flex items-center justify-center gap-3 mb-12 px-4 flex-wrap">
        <button
          onClick={() => setActivePhase(null)}
          className="px-4 py-2 rounded-full text-sm md:text-base font-sans tracking-wider uppercase transition-all"
          style={{
            background: activePhase === null ? timelineColor : "var(--marvel-surface)",
            color: activePhase === null ? "var(--foreground)" : "var(--muted-foreground)",
            border: `1px solid ${activePhase === null ? timelineColor : "oklch(0.22 0.03 260)"}`,
          }}
        >
          All Phases
        </button>
        {phases.map((phase) => (
          <button
            key={phase.number}
            onClick={() => setActivePhase(phase.number)}
            className="px-4 py-2 rounded-full text-sm md:text-base font-sans tracking-wider uppercase transition-all"
            style={{
              background: activePhase === phase.number ? phase.stoneColor : "var(--marvel-surface)",
              color: activePhase === phase.number ? "var(--foreground)" : "var(--muted-foreground)",
              border: `1px solid ${activePhase === phase.number ? phase.stoneColor : "oklch(0.22 0.03 260)"}`,
            }}
          >
            {phase.name}
          </button>
        ))}
      </div>

      {/* Timeline scroll container */}
      <div className="relative">
        {/* Scroll buttons */}
        <button
          onClick={() => scrollTimeline("left")}
          className="absolute left-2 md:left-6 top-1/2 -translate-y-1/2 p-2 rounded-full glass hidden md:flex items-center justify-center hover:bg-foreground/10 transition-colors"
          style={{ zIndex: 10 }}
          aria-label="Scroll timeline left"
        >
          <ChevronLeft className="w-5 h-5 text-foreground" />
        </button>
        <button
          onClick={() => scrollTimeline("right")}
          className="absolute right-2 md:right-6 top-1/2 -translate-y-1/2 p-2 rounded-full glass hidden md:flex items-center justify-center hover:bg-foreground/10 transition-colors"
          style={{ zIndex: 10 }}
          aria-label="Scroll timeline right"
        >
          <ChevronRight className="w-5 h-5 text-foreground" />
        </button>

        {/* Fade edges */}
        <div
          className="absolute left-0 top-0 bottom-0 w-20 pointer-events-none"
          style={{ background: "linear-gradient(to right, var(--marvel-dark), transparent)", zIndex: 5 }}
        />
        <div
          className="absolute right-0 top-0 bottom-0 w-20 pointer-events-none"
          style={{ background: "linear-gradient(to left, var(--marvel-dark), transparent)", zIndex: 5 }}
        />

        {/* Timeline */}
        <div
          ref={scrollRef}
          className="overflow-x-auto scrollbar-hide px-16 md:px-24 pb-6"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          <div className="relative flex items-start gap-0" style={{ minWidth: "max-content" }}>
            {/* Timeline line */}
            <div
              className="absolute top-12 left-0 right-0 h-px"
              style={{
                background: `linear-gradient(90deg, transparent, ${timelineColor}60, ${timelineColor}60, transparent)`,
              }}
            />

            {filteredEvents.map((event, index) => {
              const phaseColor = getPhaseColor(event.phase)
              const isSelected = selectedEvent?.id === event.id
              const hasLore = loreMode && event.loreNote

              return (
                <motion.div
                  key={event.id}
                  className="relative flex flex-col items-center"
                  style={{ width: 180, flexShrink: 0 }}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                >
                  {/* Year marker */}
                  <p className="text-sm md:text-base font-mono text-muted-foreground mb-2 tabular-nums">
                    {event.year}
                  </p>

                  {/* Node */}
                  <motion.button
                    className="relative cursor-pointer"
                    style={{ zIndex: 2 }}
                    onClick={() => setSelectedEvent(isSelected ? null : event)}
                    whileHover={{ scale: 1.2 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <div
                      className="w-6 h-6 rounded-full flex items-center justify-center"
                      style={{
                        background: isSelected ? phaseColor : "var(--marvel-surface)",
                        border: `2px solid ${phaseColor}`,
                        boxShadow: isSelected ? `0 0 20px ${phaseColor}60` : `0 0 8px ${phaseColor}20`,
                      }}
                    >
                      {event.type === "film" ? (
                        <Film className="w-3 h-3" style={{ color: isSelected ? "var(--foreground)" : phaseColor }} />
                      ) : event.type === "series" ? (
                        <Tv className="w-3 h-3" style={{ color: isSelected ? "var(--foreground)" : phaseColor }} />
                      ) : (
                        <BookOpen className="w-3 h-3" style={{ color: isSelected ? "var(--foreground)" : phaseColor }} />
                      )}
                    </div>
                    {/* Lore indicator */}
                    {hasLore && (
                      <motion.div
                        className="absolute -top-1 -right-1 w-3 h-3 rounded-full flex items-center justify-center"
                        style={{ background: "var(--marvel-gold)", boxShadow: "0 0 6px var(--marvel-gold)" }}
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      >
                        <Eye className="w-2 h-2 text-background" />
                      </motion.div>
                    )}
                  </motion.button>

                  {/* Event title */}
                  <div className="mt-4 text-center px-2">
                    <p className="text-sm md:text-base font-sans tracking-wider text-foreground leading-tight">
                      {event.title}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1 uppercase tracking-wider">
                      Phase {event.phase}
                    </p>
                  </div>

                  {/* Expanded details */}
                  <AnimatePresence>
                    {isSelected && (
                      <motion.div
                        className="absolute top-24 left-1/2 -translate-x-1/2 w-64 rounded-lg p-4 glass"
                        style={{
                          zIndex: 20,
                          border: `1px solid ${phaseColor}30`,
                          boxShadow: `0 0 30px ${phaseColor}15`,
                        }}
                        initial={{ opacity: 0, y: -10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -10, scale: 0.95 }}
                        transition={{ duration: 0.2 }}
                      >
                        <p className="text-xs text-muted-foreground leading-relaxed">
                          {event.description}
                        </p>
                        {hasLore && (
                          <div
                            className="mt-3 pt-3"
                            style={{ borderTop: `1px solid oklch(0.75 0.15 80 / 0.3)` }}
                          >
                            <div className="flex items-center gap-1.5 mb-1.5">
                              <Eye className="w-3 h-3" style={{ color: "var(--marvel-gold)" }} />
                              <span className="text-sm tracking-wider uppercase font-sans" style={{ color: "var(--marvel-gold)" }}>
                                Lore Note
                              </span>
                            </div>
                            <p className="text-base leading-relaxed" style={{ color: "oklch(0.75 0.15 80 / 0.8)" }}>
                              {event.loreNote}
                            </p>
                          </div>
                        )}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Phase summary strip */}
      <div className="max-w-5xl mx-auto mt-16 px-4">
        <div className="flex flex-wrap items-center justify-center gap-6">
          {phases.map((phase) => {
            const count = events.filter((e) => e.phase === phase.number).length
            return (
              <motion.div
                key={phase.number}
                className="flex items-center gap-3"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
              >
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ background: phase.stoneColor, boxShadow: `0 0 8px ${phase.stoneColor}60` }}
                />
                <div>
                  <p className="text-sm md:text-base font-sans tracking-wider text-foreground">
                    {phase.name}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {phase.years} &middot; {count} {count === 1 ? "entry" : "entries"}
                  </p>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
