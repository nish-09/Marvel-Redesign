"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"
import Image from "next/image"

const storyBeats = [
  {
    title: "The Genesis",
    subtitle: "2008 - A new era begins",
    text: "In a cave, with a box of scraps, Tony Stark forged more than a suit. He forged a universe.",
  },
  {
    title: "Assembly",
    subtitle: "2012 - Heroes unite",
    text: "Earth's Mightiest Heroes answered the call. The Avengers assembled, and nothing was ever the same.",
  },
  {
    title: "The Infinity Saga",
    subtitle: "2018 - The stakes reach cosmic proportions",
    text: "Thanos sought balance through destruction. The universe held its breath as the snap echoed across reality.",
  },
  {
    title: "Endgame",
    subtitle: "2019 - Whatever it takes",
    text: "Time bends. Sacrifices are made. The final battle determines the fate of everything that ever was, and ever will be.",
  },
]

export function ScrollHero() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  })

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"])
  const overlayOpacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.3, 0.6, 0.7, 0.9])

  return (
    <section
      ref={containerRef}
      className="relative"
      style={{ height: `${(storyBeats.length + 1) * 100}vh` }}
    >
      {/* Sticky background */}
      <div className="sticky top-0 h-screen overflow-hidden">
        <motion.div className="absolute inset-0" style={{ y: bgY }}>
          <Image
            src="/images/portal-bg.jpg"
            alt="Cosmic background"
            fill
            className="object-cover"
            sizes="100vw"
            priority
          />
        </motion.div>

        <motion.div
          className="absolute inset-0"
          style={{
            background: "oklch(0.08 0.01 260)",
            opacity: overlayOpacity,
          }}
        />

        {/* Scanlines */}
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.03]"
          style={{
            backgroundImage:
              "repeating-linear-gradient(0deg, transparent, transparent 2px, oklch(0.95 0 0 / 0.05) 2px, oklch(0.95 0 0 / 0.05) 4px)",
          }}
        />
      </div>

      {/* Story beats */}
      {storyBeats.map((beat, index) => {
        const startProgress = index / storyBeats.length
        const endProgress = (index + 1) / storyBeats.length

        return (
          <ScrollBeat
            key={index}
            beat={beat}
            index={index}
            scrollYProgress={scrollYProgress}
            start={startProgress}
            end={endProgress}
          />
        )
      })}
    </section>
  )
}

function ScrollBeat({
  beat,
  index,
  scrollYProgress,
  start,
  end,
}: {
  beat: typeof storyBeats[0]
  index: number
  scrollYProgress: ReturnType<typeof useScroll>["scrollYProgress"]
  start: number
  end: number
}) {
  const opacity = useTransform(
    scrollYProgress,
    [start, start + 0.05, end - 0.05, end],
    [0, 1, 1, 0]
  )

  const y = useTransform(
    scrollYProgress,
    [start, start + 0.05, end - 0.05, end],
    [60, 0, 0, -60]
  )

  const scale = useTransform(
    scrollYProgress,
    [start, start + 0.05, end - 0.05, end],
    [0.95, 1, 1, 0.95]
  )

  return (
    <motion.div
      className="fixed inset-0 flex items-center justify-center pointer-events-none px-4"
      style={{ opacity, y, scale, zIndex: 5 }}
    >
      <div className="text-center max-w-2xl text-base md:text-lg lg:text-xl">
        <motion.span
          className="inline-block text-[10px] tracking-[0.5em] uppercase font-sans mb-4"
          style={{ color: "var(--marvel-red)" }}
        >
          Act {String(index + 1).padStart(2, "0")}
        </motion.span>

        {/* TITLE WITH GLOW */}
        <h2 className="text-4xl md:text-6xl lg:text-7xl font-serif tracking-wider text-white drop-shadow-[0_0_20px_rgba(255,255,255,0.35)] mb-4">
          {beat.title}
        </h2>

        {/* SUBTITLE (NO WHITE WASHOUT) */}
        <p className="text-xs tracking-[0.3em] uppercase text-white/70 mb-6 font-sans">
          {beat.subtitle}
        </p>

        <div
          className="h-px mx-auto mb-6"
          style={{
            width: 80,
            background: "linear-gradient(90deg, transparent, var(--marvel-red), transparent)",
          }}
        />

        <p className="text-sm md:text-base text-muted-foreground leading-relaxed max-w-lg mx-auto">
          {beat.text}
        </p>
      </div>
    </motion.div>
  )
}