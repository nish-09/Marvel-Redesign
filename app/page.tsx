"use client"

import { useState, useCallback } from "react"
import { AnimatePresence } from "framer-motion"
import { PortalLoader } from "@/components/portal-loader"
import { CinematicEntry } from "@/components/cinematic-entry"
import { NavBar } from "@/components/nav-bar"
import { ScrollHero } from "@/components/scroll-hero"
import { CharacterNavigation } from "@/components/character-navigation"
import { InteractiveTimeline } from "@/components/interactive-timeline"
import { MultiverseToggle } from "@/components/multiverse-toggle"
import { StoryRecommender } from "@/components/story-recommender"
import { PhaseTracker } from "@/components/phase-tracker"
import { ParticleField } from "@/components/particles"
import { characters, multiverseTimelines } from "@/lib/mcu-data"

type AppPhase = "loading" | "entry" | "main"

export default function Page() {
  const [appPhase, setAppPhase] = useState<AppPhase>("loading")
  const [activeTimeline, setActiveTimeline] = useState("sacred")
  const [loreMode, setLoreMode] = useState(false)
  const [watchedFilms, setWatchedFilms] = useState<Set<string>>(new Set())

  const handleLoaderComplete = useCallback(() => {
    setAppPhase("entry")
  }, [])

  const handleEnterUniverse = useCallback((universeId: string) => {
    setActiveTimeline(universeId)
    setAppPhase("main")
  }, [])

  const handleToggleFilm = useCallback((filmId: string) => {
    setWatchedFilms((prev) => {
      const next = new Set(prev)
      if (next.has(filmId)) {
        next.delete(filmId)
      } else {
        next.add(filmId)
      }
      return next
    })
  }, [])

  const currentTimeline = multiverseTimelines.find((t) => t.id === activeTimeline) ?? multiverseTimelines[0]
  const particleColor = activeTimeline === "sacred" ? "100, 140, 255" : activeTimeline === "what-if" ? "220, 180, 80" : "255, 100, 100"

  return (
    <main className="relative min-h-screen" style={{ background: "var(--marvel-dark)" }}>
      
      {/* Particle background - throughout entire page */}
      <div className="fixed inset-0 pointer-events-none" style={{ zIndex: 1, height: "100vh" }}>
        <ParticleField color={particleColor} count={200} speed={0.15} />
      </div>

      {/* Portal Loader */}
      <AnimatePresence mode="wait">
        {appPhase === "loading" && (
          <PortalLoader onComplete={handleLoaderComplete} />
        )}
      </AnimatePresence>


      {/* Cinematic Entry */}
      <AnimatePresence mode="wait">
        {appPhase === "entry" && (
          <CinematicEntry onEnter={handleEnterUniverse} />
        )}
      </AnimatePresence>

      {/* Main Experience */}
      <AnimatePresence>
        {appPhase === "main" && (
          <>
            {/* Navigation */}
            <NavBar loreMode={loreMode} onToggleLore={() => setLoreMode((p) => !p)} />

            {/* Noise overlay */}
            <div className="noise-overlay fixed inset-0 pointer-events-none" style={{ zIndex: 2 }} />

            {/* Scroll-based story intro */}
            <ScrollHero />

            {/* Character Navigation */}
            <div id="characters" className="relative" style={{ zIndex: 3 }}>
              <CharacterNavigation characters={characters} />
            </div>

            {/* Multiverse Toggle + Timeline */}
            <div id="timeline" className="relative" style={{ zIndex: 3 }}>
              <div className="py-8">
                <MultiverseToggle
                  timelines={multiverseTimelines}
                  activeTimeline={activeTimeline}
                  onSelect={setActiveTimeline}
                />
              </div>
              <InteractiveTimeline
                events={currentTimeline.events}
                loreMode={loreMode}
                timelineColor={currentTimeline.color}
              />
            </div>

            {/* Story Recommender */}
            <div id="journey" className="relative" style={{ zIndex: 3 }}>
              <StoryRecommender />
            </div>

            {/* Phase Tracker */}
            <div id="tracker" className="relative" style={{ zIndex: 3 }}>
              <PhaseTracker watchedFilms={watchedFilms} onToggleFilm={handleToggleFilm} />
            </div>

            {/* Footer */}
            <footer className="relative py-16 text-center" style={{ zIndex: 3 }}>
              <div className="h-px mx-auto mb-12" style={{ width: 200, background: "linear-gradient(90deg, transparent, var(--marvel-red), transparent)" }} />
              <p className="text-base md:text-lg tracking-[0.3em] uppercase text-white font-sans mb-2 font-semibold">
                With Great Power
              </p>
              <p className="text-sm md:text-base text-white/70">
                Comes Great Responsibility. Explore the MCU Multiverse.
              </p>
            </footer>
          </>
        )}
      </AnimatePresence>
    </main>
  )
}
