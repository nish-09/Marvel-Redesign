"use client"

import { motion, AnimatePresence } from "framer-motion"
import { useState } from "react"
import Image from "next/image"
import { characters, timelineEvents } from "@/lib/mcu-data"
import type { MCUCharacter, MCUEvent } from "@/lib/mcu-data"
import { ArrowRight, Play, RotateCcw } from "lucide-react"

function getJourney(selected: MCUCharacter[]): MCUEvent[] {
  const characterIds = selected.map((c) => c.id)
  const relevantEvents = timelineEvents.filter((event) =>
    event.characters.some((c) => characterIds.includes(c))
  )
  // Sort by year, dedupe
  const seen = new Set<string>()
  return relevantEvents
    .sort((a, b) => a.year - b.year)
    .filter((e) => {
      if (seen.has(e.id)) return false
      seen.add(e.id)
      return true
    })
}

export function StoryRecommender() {
  const [selectedCharacters, setSelectedCharacters] = useState<MCUCharacter[]>([])
  const [journey, setJourney] = useState<MCUEvent[] | null>(null)
  const [isGenerating, setIsGenerating] = useState(false)

  const toggleCharacter = (char: MCUCharacter) => {
    setJourney(null)
    setSelectedCharacters((prev) =>
      prev.find((c) => c.id === char.id)
        ? prev.filter((c) => c.id !== char.id)
        : [...prev, char]
    )
  }

  const generateJourney = () => {
    if (selectedCharacters.length === 0) return
    setIsGenerating(true)
    // Simulate AI processing
    setTimeout(() => {
      setJourney(getJourney(selectedCharacters))
      setIsGenerating(false)
    }, 1500)
  }

  const reset = () => {
    setSelectedCharacters([])
    setJourney(null)
  }

  return (
    <section className="relative py-24 md:py-32 overflow-hidden">
      <div className="max-w-5xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.p
            className="text-sm md:text-base tracking-[0.4em] uppercase text-muted-foreground mb-4 font-sans font-semibold"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
          </motion.p>
          <motion.h2
            className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold tracking-wider text-foreground"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            Your MCU Journey
          </motion.h2>
          <motion.div
            className="h-px mx-auto mt-6"
            style={{ background: "linear-gradient(90deg, transparent, var(--marvel-gold), transparent)" }}
            initial={{ width: 0 }}
            whileInView={{ width: 200 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 1 }}
          />
          <motion.p
            className="mt-6 text-base md:text-lg text-muted-foreground max-w-lg mx-auto leading-relaxed font-medium"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            Select your favorite characters and we will generate a personalized
            viewing path through the MCU.
          </motion.p>
        </div>

        {/* Character selection */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 mb-10">
          {characters.map((char) => {
            const isSelected = selectedCharacters.find((c) => c.id === char.id)
            return (
              <motion.button
                key={char.id}
                className="group relative rounded-lg overflow-hidden cursor-pointer"
                style={{
                  aspectRatio: "1",
                  border: `2px solid ${isSelected ? char.themeColor : "oklch(0.22 0.03 260)"}`,
                  boxShadow: isSelected ? `0 0 20px ${char.themeColor}40` : "none",
                }}
                onClick={() => toggleCharacter(char)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Image
                  src={char.image}
                  alt={char.alias}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 25vw, 14vw"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background: `linear-gradient(to top, oklch(0.08 0.01 260) 0%, oklch(0.08 0.01 260 / 0.3) 100%)`,
                    opacity: isSelected ? 0.5 : 0.7,
                  }}
                />
                {isSelected && (
                  <motion.div
                    className="absolute inset-0 rounded-lg"
                    style={{ boxShadow: `inset 0 0 0 2px ${char.themeColor}` }}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  />
                )}
                <span className="absolute bottom-1.5 left-0 right-0 text-center text-xs md:text-sm font-sans tracking-wider uppercase text-foreground font-semibold">
                  {char.alias}
                </span>
              </motion.button>
            )
          })}
        </div>

        {/* Generate button */}
        <div className="flex items-center justify-center gap-4 mb-12">
          <motion.button
            className="flex items-center gap-2 px-6 py-3 rounded-full text-sm md:text-base font-sans tracking-widest uppercase cursor-pointer transition-all font-semibold"
            style={{
              background: selectedCharacters.length > 0 ? "var(--marvel-red)" : "var(--marvel-surface)",
              color: selectedCharacters.length > 0 ? "var(--foreground)" : "var(--muted-foreground)",
              border: `1px solid ${selectedCharacters.length > 0 ? "var(--marvel-red)" : "oklch(0.22 0.03 260)"}`,
              opacity: selectedCharacters.length > 0 ? 1 : 0.5,
            }}
            onClick={generateJourney}
            whileHover={selectedCharacters.length > 0 ? { scale: 1.03 } : {}}
            whileTap={selectedCharacters.length > 0 ? { scale: 0.97 } : {}}
            disabled={selectedCharacters.length === 0}
          >
            {isGenerating ? (
              <>
                <motion.div
                  className="w-4 h-4 rounded-full border-2 border-foreground/30 border-t-foreground"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                />
                Generating...
              </>
            ) : (
              <>
                <Play className="w-3 h-3" />
                Generate Journey
              </>
            )}
          </motion.button>
          {(journey || selectedCharacters.length > 0) && (
            <motion.button
              className="flex items-center gap-2 px-4 py-3 rounded-full text-sm md:text-base font-sans tracking-wider text-muted-foreground hover:text-foreground transition-colors font-semibold"
              onClick={reset}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <RotateCcw className="w-3 h-3" />
              Reset
            </motion.button>
          )}
        </div>

        {/* Journey visualization */}
        <AnimatePresence>
          {journey && (
            <motion.div
              className="relative"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 30 }}
            >
              <div className="text-center mb-8">
                <p className="text-sm md:text-base tracking-[0.3em] uppercase font-sans font-semibold" style={{ color: "var(--marvel-gold)" }}>
                  Your Personalized MCU Path
                </p>
                <p className="text-base md:text-lg text-muted-foreground mt-2 font-medium">
                  {journey.length} films and events featuring your chosen heroes
                </p>
              </div>

              <div className="relative flex flex-col gap-0">
                {/* Connecting line */}
                <div
                  className="absolute left-6 top-0 bottom-0 w-px"
                  style={{ background: "linear-gradient(to bottom, var(--marvel-blue), var(--marvel-red), var(--marvel-gold))" }}
                />

                {journey.map((event, index) => (
                  <motion.div
                    key={event.id}
                    className="relative flex items-start gap-6 py-4"
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    {/* Node */}
                    <div className="relative flex-shrink-0">
                      <div
                        className="w-3 h-3 rounded-full"
                        style={{
                          background: "var(--marvel-red)",
                          boxShadow: "0 0 10px oklch(0.6 0.22 25 / 0.5)",
                          marginTop: 4,
                        }}
                      />
                    </div>

                    {/* Content */}
                    <div className="flex-1 rounded-lg p-4" style={{ background: "var(--marvel-surface)", border: "1px solid oklch(0.22 0.03 260)" }}>
                      <div className="flex items-center gap-3 mb-1.5">
                        <span className="text-xs md:text-sm font-mono text-muted-foreground tabular-nums font-semibold">
                          {event.year}
                        </span>
                        <ArrowRight className="w-3 h-3 text-muted-foreground" />
                        <span className="text-sm md:text-base font-sans tracking-wider text-foreground font-semibold">
                          {event.title}
                        </span>
                      </div>
                      <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                        {event.description}
                      </p>
                    </div>

                    {/* Step number */}
                    <span className="text-xs md:text-sm font-mono text-muted-foreground/30 pt-1 flex-shrink-0 font-semibold">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
