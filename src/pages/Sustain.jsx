"use client"

import { motion, useScroll, useMotionValue } from "framer-motion"
import { useEffect } from "react"

export default function Sustain() {
  /* 🔥 Motion values (safe outside React render cycle) */
  const glowOpacity = useMotionValue(0.25)
  const glowScale = useMotionValue(1)

  const { scrollYProgress } = useScroll()

  /* 🔥 Scroll-based glow (NO mutation warnings) */
  useEffect(() => {
    const unsubscribe = scrollYProgress.on("change", (v) => {
      glowOpacity.set(0.25 + v * 0.45)
      glowScale.set(1 + v * 0.15)
    })

    return () => unsubscribe()
  }, [scrollYProgress, glowOpacity, glowScale])

  return (
    <main className="bg-[#0b0f14] text-white overflow-hidden">

      {/* ================= HERO ================= */}
      <section className="relative py-40 overflow-hidden">

        {/* 🔥 Scroll Glow Layer */}
        <motion.div
          style={{ opacity: glowOpacity, scale: glowScale }}
          className="pointer-events-none absolute inset-0
            bg-[radial-gradient(circle_at_top,#00e5ff55,transparent_65%)]"
        />

        <motion.div
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          viewport={{ once: true }}
          className="relative z-10 max-w-6xl mx-auto px-6 text-center"
        >
          <span className="text-xs tracking-[0.6em] text-gray-500">
            SUSTAINABILITY
          </span>

          <h1
            className="mt-8 text-4xl md:text-6xl font-extrabold tracking-widest
              text-[#00e5ff] drop-shadow-[0_0_40px_#00e5ff66]"
          >
            ENGINEERED RESPONSIBILITY
          </h1>

          <p className="mt-10 max-w-3xl mx-auto text-gray-400 text-lg leading-relaxed">
            Sustainability isn’t an initiative.
            It’s a system-level architecture designed for permanence.
          </p>
        </motion.div>
      </section>

      {/* ================= PHILOSOPHY ================= */}
      <section className="relative py-40 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-24 items-center">

          {/* TEXT */}
          <motion.div
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <span className="text-xs tracking-[0.6em] text-gray-500">
              OUR PHILOSOPHY
            </span>

            <h2 className="mt-6 text-3xl md:text-4xl font-bold tracking-widest">
              CLOSED-LOOP <span className="text-[#00e5ff]">INTELLIGENCE</span>
            </h2>

            <p className="mt-8 text-gray-400 leading-relaxed text-lg">
              Linear recycling extracts value once.
              Our systems preserve value indefinitely.
            </p>

            <p className="mt-6 text-gray-500 leading-relaxed">
              Every machine is tuned to reduce entropy, energy waste,
              and material degradation.
            </p>
          </motion.div>

          {/* ⚡ Magnetic / Tilt Visual */}
          <motion.div
            whileHover={{
              scale: 1.04,
              rotateX: 6,
              rotateY: -6,
            }}
            transition={{
              type: "spring",
              stiffness: 180,
              damping: 18,
            }}
            className="relative h-[420px] rounded-3xl
              bg-gradient-to-br from-[#00e5ff22] via-transparent to-transparent
              border border-white/10
              shadow-[0_0_140px_#00e5ff33]
              will-change-transform"
          >
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-6xl tracking-[0.6em] text-[#00e5ff]/30">
                LOOP
              </span>
            </div>
          </motion.div>

        </div>
      </section>

      {/* ================= IMPACT METRICS ================= */}
      <section className="relative py-40 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 text-center">

          <span className="text-xs tracking-[0.6em] text-gray-500">
            MEASURABLE IMPACT
          </span>

          <h2 className="mt-6 text-3xl md:text-4xl font-bold tracking-widest">
            PERFORMANCE WITH <span className="text-[#00e5ff]">ACCOUNTABILITY</span>
          </h2>

          <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { value: "92%", label: "Material Recovery Efficiency" },
              { value: "−38%", label: "Energy Consumption Reduction" },
              { value: "Zero", label: "Downcycling Loss" },
            ].map((item, i) => (
              <motion.div
                key={i}
                whileHover={{
                  y: -14,
                  scale: 1.05,
                  boxShadow: "0 0 120px rgba(0,229,255,0.35)",
                }}
                transition={{
                  type: "spring",
                  stiffness: 220,
                  damping: 16,
                }}
                className="relative p-10 rounded-3xl
                  bg-white/[0.02] border border-white/10
                  cursor-default"
              >
                <div
                  className="text-4xl font-extrabold text-[#00e5ff]
                    drop-shadow-[0_0_25px_#00e5ff66]"
                >
                  {item.value}
                </div>
                <p className="mt-4 text-gray-400 tracking-wide">
                  {item.label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= FUTURE ================= */}
      <section className="relative py-40 border-t border-white/10">
        <motion.div
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto px-6 text-center"
        >
          <span className="text-xs tracking-[0.6em] text-gray-500">
            THE FUTURE
          </span>

          <h2 className="mt-6 text-3xl md:text-4xl font-bold tracking-widest">
            SUSTAINABILITY <span className="text-[#00e5ff]">AT SCALE</span>
          </h2>

          <p className="mt-10 text-gray-400 text-lg leading-relaxed">
            MELTRAX is engineering infrastructure that scales without
            environmental compromise.
          </p>

          <div className="mt-14 flex justify-center">
            <div className="h-px w-40 bg-gradient-to-r from-transparent via-[#00e5ff] to-transparent" />
          </div>
        </motion.div>
      </section>

    </main>
  )
}
