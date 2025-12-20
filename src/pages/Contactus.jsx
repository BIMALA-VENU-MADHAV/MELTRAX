"use client"

import { motion } from "framer-motion"

export default function Contactus() {
  return (
    <main className="min-h-screen bg-[#0b0f14] text-white">

      {/* ====== TOP LINE ====== */}
      <div className="px-6 pt-10 max-w-7xl mx-auto flex justify-between items-center">
        <span className="text-xs tracking-[0.5em] text-gray-500">
          CONTACT
        </span>
        <span className="text-xs tracking-widest text-gray-600">
          MELTRAX SYSTEMS
        </span>
      </div>

      {/* ====== MAIN CONTENT ====== */}
      <section className="max-w-7xl mx-auto px-6 py-32 grid lg:grid-cols-2 gap-32">

        {/* LEFT — STATEMENT */}
        <div>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight leading-[1.05]">
            Serious work
            <br />
            starts with
            <br />
            <span className="text-[#00e5ff]">clear intent.</span>
          </h1>

          <p className="mt-12 text-gray-400 max-w-xl leading-relaxed text-lg">
            MELTRAX engages with operators, manufacturers, and institutions
            solving real industrial problems at scale.
          </p>

          <p className="mt-6 text-gray-500 max-w-xl leading-relaxed">
            If you’re exploring partnerships, infrastructure deployment,
            or proprietary technology collaboration — proceed.
          </p>
        </div>

        {/* RIGHT — FORM (COMMAND STYLE) */}
        <motion.form
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="space-y-16"
          onSubmit={(e) => {
            e.preventDefault()
            alert("Submitted (demo)")
          }}
        >

          {/* FIELD */}
          <div>
            <p className="text-xs tracking-[0.4em] text-gray-600 mb-3">
              IDENTIFY YOURSELF
            </p>
            <input
              placeholder="Name / Organization"
              className="w-full bg-transparent border-none
                text-2xl md:text-3xl text-white placeholder:text-gray-700
                focus:outline-none focus:text-[#00e5ff]
                transition-colors"
            />
            <div className="h-px w-full bg-white/10 mt-4" />
          </div>

          {/* FIELD */}
          <div>
            <p className="text-xs tracking-[0.4em] text-gray-600 mb-3">
               EMAIL
            </p>
            <input
              placeholder="Enter your Email"
              className="w-full bg-transparent border-none
                text-2xl md:text-3xl text-white placeholder:text-gray-700
                focus:outline-none focus:text-[#00e5ff]
                transition-colors"
            />
            <div className="h-px w-full bg-white/10 mt-4" />
          </div>

          {/* FIELD */}
          <div>
            <p className="text-xs tracking-[0.4em] text-gray-600 mb-3">
              OBJECTIVE
            </p>
            <textarea
              rows={3}
              placeholder="Your message..."
              className="w-full bg-transparent border-none resize-none
                text-2xl md:text-3xl text-white placeholder:text-gray-700
                focus:outline-none focus:text-[#00e5ff]
                transition-colors"
            />
            <div className="h-px w-full bg-white/10 mt-4" />
          </div>

          {/* ACTION */}
          <motion.button
            whileHover={{ x: 8 }}
            transition={{ type: "spring", stiffness: 200, damping: 20 }}
            className="flex items-center gap-4 text-sm tracking-[0.4em]
              text-gray-400 hover:text-[#00e5ff]"
          >
            <span>TRANSMIT MESSAGE</span>
            <span className="text-lg">→</span>
          </motion.button>

        </motion.form>
      </section>

      {/* ====== FOOT ====== */}
      <div className="px-6 pb-12 max-w-7xl mx-auto text-xs text-gray-600 tracking-widest">
        © {new Date().getFullYear()} MELTRAX — ENGINEERED SYSTEMS
      </div>

    </main>
  )
}
