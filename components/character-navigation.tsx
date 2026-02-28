"use client"

import { motion, AnimatePresence } from "framer-motion"
import { useState, useEffect } from "react"
import Image from "next/image"
import type { MCUCharacter } from "@/lib/mcu-data"
import { X, Zap, Shield, Swords, Sparkles, ChevronLeft, ChevronRight } from "lucide-react"

const abilityIcons: Record<string, React.ReactNode> = {
  default: <Zap className="w-3 h-3" />,
  shield: <Shield className="w-3 h-3" />,
  combat: <Swords className="w-3 h-3" />,
  magic: <Sparkles className="w-3 h-3" />,
}

function getAbilityIcon(ability: string) {
  const lower = ability.toLowerCase()
  if (lower.includes("shield") || lower.includes("armor") || lower.includes("suit")) return abilityIcons.shield
  if (lower.includes("combat") || lower.includes("strength")) return abilityIcons.combat
  if (lower.includes("magic") || lower.includes("mystic") || lower.includes("chaos") || lower.includes("reality")) return abilityIcons.magic
  return abilityIcons.default
}

export function CharacterNavigation({ characters }: { characters: MCUCharacter[] }) {
  const [selectedCharacter, setSelectedCharacter] = useState<MCUCharacter | null>(null)
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
  const [carouselIndex, setCarouselIndex] = useState(0)
  const VISIBLE_CARDS = 3

  useEffect(() => {
    const interval = setInterval(() => {
      setCarouselIndex((prev) => (prev + 1) % characters.length)
    }, 3000)
    return () => clearInterval(interval)
  }, [characters.length])

  const getVisibleCharacters = () => {
    const visible = []
    for (let i = 0; i < VISIBLE_CARDS; i++) {
      visible.push(characters[(carouselIndex + i) % characters.length])
    }
    return visible
  }

  const handlePrev = () => {
    setCarouselIndex((prev) => (prev - 1 + characters.length) % characters.length)
  }

  const handleNext = () => {
    setCarouselIndex((prev) => (prev + 1) % characters.length)
  }

  return (
    <section className="relative py-24 md:py-32 overflow-hidden">
      {/* Section header */}
      <div className="text-center mb-16 md:mb-20 px-4">
        <motion.h2
          className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold tracking-wider text-white"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Choose Your Champion
        </motion.h2>
        <motion.div
          className="h-px mx-auto mt-6"
          style={{ background: "linear-gradient(90deg, transparent, var(--marvel-red), transparent)" }}
          initial={{ width: 0 }}
          whileInView={{ width: 200 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 1 }}
        />
      </div>

      {/* Character carousel */}
      <div className="max-w-7xl mx-auto px-4">
        <div className="relative flex items-center justify-between gap-4">
          {/* Previous button */}
          <motion.button
            onClick={handlePrev}
            className="z-20 p-2 rounded-full transition-all"
            style={{
              background: "oklch(0.12 0.015 260)",
              border: "1px solid oklch(0.22 0.03 260)",
            }}
            whileHover={{ scale: 1.1, borderColor: "var(--marvel-red)" }}
            whileTap={{ scale: 0.95 }}
          >
            <ChevronLeft className="w-6 h-6 text-white" />
          </motion.button>

          {/* Carousel cards */}
          <div className="flex-1 overflow-hidden">
            <div className="grid grid-cols-3 gap-4 md:gap-6">
              <AnimatePresence mode="wait">
                {getVisibleCharacters().map((char, index) => (
                  <motion.button
                    key={`${carouselIndex}-${index}`}
                    className="group relative cursor-pointer rounded-lg overflow-hidden"
                    style={{
                      aspectRatio: "2/2",
                      border: `1px solid oklch(0.22 0.03 260)`,
                    }}
                    initial={{ x: 100 }}
                    animate={{ x: 0 }}
                    exit={{ x: -100 }}
                    transition={{ duration: 0.5 }}
                    onMouseEnter={() => setHoveredIndex(index)}
                    onMouseLeave={() => setHoveredIndex(null)}
                    onClick={() => setSelectedCharacter(char)}
                    whileHover={{ y: -8, scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                  >
                    {/* Character image */}
                    <Image
                      src={char.image}
                      alt={char.alias}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                      sizes="33vw"
                    />
                    {/* Dark overlay */}
                    <div
                      className="absolute inset-0 transition-opacity duration-500"
                      style={{
                        background: `linear-gradient(to top, oklch(0.08 0.01 260) 0%, oklch(0.08 0.01 260 / 0.4) 50%, transparent 100%)`,
                        opacity: hoveredIndex === index ? 0.6 : 0.8,
                      }}
                    />
                    {/* Colored border on hover */}
                    <div
                      className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                      style={{
                        boxShadow: `inset 0 0 0 1px ${char.themeColor}, 0 0 20px ${char.themeColor}40`,
                      }}
                    />
                    {/* Character info */}
                    <div className="absolute bottom-0 left-0 right-0 p-4 md:p-5">
                      <p className="font-sans text-sm md:text-base tracking-[0.2em] uppercase text-white font-semibold">
                        {char.name}
                      </p>
                      <h3
                        className="font-serif text-lg md:text-xl tracking-wide text-red-500 font-bold mt-1"
                        style={{
                          textShadow: hoveredIndex === index ? `0 0 10px var(--marvel-red)` : "none",
                          transition: "text-shadow 0.5s ease",
                        }}
                      >
                        {char.alias}
                      </h3>
                    </div>
                  </motion.button>
                ))}
              </AnimatePresence>
            </div>
          </div>

          {/* Next button */}
          <motion.button
            onClick={handleNext}
            className="z-20 p-2 rounded-full transition-all"
            style={{
              background: "oklch(0.12 0.015 260)",
              border: "1px solid oklch(0.22 0.03 260)",
            }}
            whileHover={{ scale: 1.1, borderColor: "var(--marvel-red)" }}
            whileTap={{ scale: 0.95 }}
          >
            <ChevronRight className="w-6 h-6 text-white" />
          </motion.button>
        </div>
      </div>

      {/* Character detail modal */}
      <AnimatePresence>
        {selectedCharacter && (
          <motion.div
            className="fixed inset-0 flex items-center justify-center p-4"
            style={{ zIndex: 70 }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* Backdrop */}
            <motion.div
              className="absolute inset-0"
              style={{ background: "oklch(0.08 0.01 260 / 0.9)", backdropFilter: "blur(20px)" }}
              onClick={() => setSelectedCharacter(null)}
            />

            {/* Content */}
            <motion.div
              className="relative max-w-4xl w-full rounded-xl overflow-hidden"
              style={{
                background: "var(--marvel-surface)",
                border: `1px solid ${selectedCharacter.themeColor}30`,
                boxShadow: `0 0 60px ${selectedCharacter.themeColor}15`,
              }}
              initial={{ scale: 0.8, y: 40, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.8, y: 40, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
            >
              {/* Close button */}
              <button
                onClick={() => setSelectedCharacter(null)}
                className="absolute top-4 right-4 p-2 rounded-full z-10 transition-colors hover:bg-foreground/10"
                aria-label="Close character details"
              >
                <X className="w-5 h-5 text-foreground" />
              </button>

              <div className="flex flex-col md:flex-row">
                {/* Character image */}
                <div className="relative w-full md:w-2/5 aspect-[3/4] md:aspect-auto md:min-h-[480px]">
                  <Image
                    src={selectedCharacter.image}
                    alt={selectedCharacter.alias}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 40vw"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background: `linear-gradient(to right, transparent, var(--marvel-surface))`,
                    }}
                  />
                  <div
                    className="absolute inset-0 md:hidden"
                    style={{
                      background: `linear-gradient(to top, var(--marvel-surface) 20%, transparent 60%)`,
                    }}
                  />
                </div>

                {/* Character info */}
                <div className="relative flex-1 p-8 md:p-10">
                  <motion.p
                    className="text-xs tracking-[0.3em] uppercase font-sans mb-2"
                    style={{ color: selectedCharacter.themeColor }}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 }}
                  >
                    {selectedCharacter.name}
                  </motion.p>
                  <motion.h2
                    className="text-3xl md:text-4xl font-serif tracking-wider text-foreground mb-4"
                    style={{ textShadow: `0 0 30px ${selectedCharacter.themeColor}40` }}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.15 }}
                  >
                    {selectedCharacter.alias}
                  </motion.h2>
                  <motion.div
                    className="h-px mb-6"
                    style={{ background: `linear-gradient(90deg, ${selectedCharacter.themeColor}, transparent)` }}
                    initial={{ width: 0 }}
                    animate={{ width: "100%" }}
                    transition={{ delay: 0.2, duration: 0.8 }}
                  />
                  <motion.p
                    className="text-sm text-muted-foreground leading-relaxed mb-8"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.25 }}
                  >
                    {selectedCharacter.bio}
                  </motion.p>

                  {/* Abilities */}
                  <motion.div
                    className="mb-8"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                  >
                    <h4 className="text-xs tracking-[0.2em] uppercase text-muted-foreground mb-3 font-sans">
                      Abilities
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedCharacter.abilities.map((ability) => (
                        <span
                          key={ability}
                          className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-sans"
                          style={{
                            background: `${selectedCharacter.themeColor}15`,
                            border: `1px solid ${selectedCharacter.themeColor}30`,
                            color: selectedCharacter.themeColor,
                          }}
                        >
                          {getAbilityIcon(ability)}
                          {ability}
                        </span>
                      ))}
                    </div>
                  </motion.div>

                  {/* Filmography */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.35 }}
                  >
                    <h4 className="text-xs tracking-[0.2em] uppercase text-muted-foreground mb-3 font-sans">
                      Appearances
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedCharacter.films.map((film) => (
                        <span
                          key={film}
                          className="px-3 py-1.5 rounded text-xs text-secondary-foreground font-sans"
                          style={{
                            background: "oklch(0.18 0.02 260)",
                            border: "1px solid oklch(0.25 0.03 260)",
                          }}
                        >
                          {film}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
