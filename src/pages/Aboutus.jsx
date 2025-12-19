import { motion } from "framer-motion"

export default function About() {
  return (
    <main className="bg-[#0b0f14] text-white overflow-hidden">
      <section className="relative py-40 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#00e5ff22,transparent_60%)]" />

        <motion.div
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          viewport={{ once: true }}
          className="relative z-10 max-w-6xl mx-auto px-6 text-center"
        >
          <span className="text-xs tracking-[0.5em] text-gray-500">
            WHO WE ARE
          </span>

          <h1 className="mt-8 text-4xl md:text-6xl font-extrabold tracking-widest text-[#00e5ff]
            drop-shadow-[0_0_30px_#00e5ff55]">
            FORGED WITH PURPOSE
          </h1>

          <p className="mt-10 max-w-3xl mx-auto text-gray-400 text-lg leading-relaxed">
            MELTRAX is not a recycling company.
            We are an industrial technology platform built to redefine how metal
            is recovered, refined, and returned to the world.
          </p>
        </motion.div>
      </section>

      {/* ORIGIN STORY */}
      <section className="relative py-40 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-24 items-center">

          {/* TEXT */}
          <motion.div
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <span className="text-xs tracking-[0.5em] text-gray-500">
              OUR ORIGIN
            </span>

            <h2 className="mt-6 text-3xl md:text-4xl font-bold tracking-widest">
              BORN FROM <span className="text-[#00e5ff]">INEFFICIENCY</span>
            </h2>

            <p className="mt-8 text-gray-400 leading-relaxed text-lg">
              Traditional recycling treats metal as waste.
              MELTRAX treats it as a strategic resource.
            </p>

            <p className="mt-6 text-gray-500 leading-relaxed">
              We were founded to solve the inefficiencies of linear recycling
              systems — material loss, energy waste, and inconsistent output.
              Our answer was simple: engineer a better loop.
            </p>

            <div className="mt-12 flex items-center gap-6">
              <div className="h-px w-24 bg-[#00e5ff]" />
              <span className="text-sm tracking-widest text-gray-400">
                METAL DESERVES BETTER
              </span>
            </div>
          </motion.div>

          {/* VISUAL */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9 }}
            viewport={{ once: true }}
            className="relative h-[420px] rounded-3xl
            bg-gradient-to-br from-[#00e5ff18] via-transparent to-transparent
            border border-white/10 shadow-[0_0_100px_#00e5ff22]"
          >
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-7xl tracking-[0.5em] text-[#00e5ff]/30">
                X
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* VALUES / PRINCIPLES */}
      <section className="relative py-40 bg-gradient-to-b from-[#0b0f14] to-black">
        <div className="max-w-7xl mx-auto px-6">

          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="text-center text-3xl md:text-4xl font-bold tracking-widest"
          >
            OUR <span className="text-[#00e5ff]">PRINCIPLES</span>
          </motion.h2>

          <div className="mt-28 grid grid-cols-1 md:grid-cols-3 gap-16">
            {[
              {
                title: "ENGINEERED PRECISION",
                desc: "Every system is built for consistency, control, and repeatable output."
              },
              {
                title: "CIRCULAR BY DEFAULT",
                desc: "Nothing is temporary. Everything is designed to return stronger."
              },
              {
                title: "INDUSTRIAL HONESTY",
                desc: "No greenwashing. Just measurable impact and real performance."
              },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                viewport={{ once: true }}
                className="group relative rounded-3xl p-12
                bg-[#0f1623] border border-white/10
                hover:border-[#00e5ff]
                transition-all duration-300"
              >
                <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100
                  bg-[radial-gradient(circle_at_top,#00e5ff33,transparent_60%)]
                  transition" />

                <h3 className="relative z-10 text-lg font-semibold tracking-widest text-[#00e5ff]">
                  {item.title}
                </h3>

                <p className="relative z-10 mt-6 text-gray-400 leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CLOSING STATEMENT */}
      <section className="relative py-40 border-t border-white/10">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto px-6 text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold tracking-widest text-[#00e5ff]">
            THIS IS MELTRAX
          </h2>

          <p className="mt-10 text-gray-400 text-lg leading-relaxed">
            We don’t recycle to comply.
            We reforge to dominate.
          </p>

          <div className="mt-12 flex justify-center">
            <div className="h-px w-40 bg-[#00e5ff]" />
          </div>
        </motion.div>
      </section>

    </main>
  )
}
