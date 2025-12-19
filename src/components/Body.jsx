import { motion } from "framer-motion"


export default function Body() {
  return (
    <main className="bg-[#0b0f14] text-white overflow-hidden">
      {/* ABOUT HERO (MATCHES HOME HERO STYLE) */}
      <section className="relative py-40 overflow-hidden">

        {/* BACKGROUND GLOW */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#00e5ff22,transparent_60%)]" />

        <motion.div
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          viewport={{ once: true }}
          className="relative z-10 max-w-5xl mx-auto px-6 text-center"
        >
          {/* HEADLINE */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-widest leading-tight">
            <span className="block text-gray-300">
              Forged with
            </span>
            <span className="block text-[#00e5ff] drop-shadow-[0_0_20px_#00e5ff99]">
              PURPOSE
            </span>
          </h1>

          {/* DESCRIPTION */}
          <p className="mt-8 max-w-2xl mx-auto text-gray-400 text-lg leading-relaxed">
            MELTRAX is not a recycling company.
            We are an industrial technology platform redefining how metal
            is recovered, refined, and returned to the world.
          </p>

          {/* CTA — SAME AS HOME */}
          <div className="mt-12 flex flex-col sm:flex-row gap-6 justify-center">
            <button
              className="px-10 py-4 bg-[#00e5ff] text-black font-bold tracking-wide rounded-full
        hover:scale-105 transition-all duration-300
        shadow-[0_0_40px_#00e5ff99]"
            >
              Our Story
            </button>

            <button
              className="px-10 py-4 border border-gray-500 text-gray-300 rounded-full
        hover:border-[#00e5ff] hover:text-[#00e5ff]
        transition-all duration-300
        shadow-[0_0_20px_#00e5ff33] hover:shadow-[0_0_30px_#00e5ff88]"
            >
              Our Principles
            </button>
          </div>
        </motion.div>
      </section>


      {/* SECTION 1 — FORGE STORY (FLAGSHIP ORIGIN) */}
      <section className="relative overflow-hidden">

        {/* AMBIENT BACKGROUND */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_left,#00e5ff18,transparent_65%)]" />

        <div className="relative max-w-7xl mx-auto px-6 py-40 grid lg:grid-cols-2 gap-24 items-center">

          {/* LEFT — STORY */}
          <motion.div
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            viewport={{ once: true }}
            className="relative"
          >
            {/* EYEBROW */}
            <span className="text-xs tracking-[0.5em] text-gray-500">
              ORIGIN
            </span>

            {/* TITLE */}
            <h2 className="mt-6 text-4xl md:text-5xl font-extrabold tracking-widest leading-tight">
              METAL <span className="text-[#00e5ff]">REBORN</span>
            </h2>

            {/* PRIMARY COPY */}
            <p className="mt-10 text-gray-400 text-lg leading-relaxed max-w-xl">
              Where others see waste, MELTRAX sees raw potential.
              We don’t recycle to survive — we reforge to dominate.
            </p>

            {/* SECONDARY COPY */}
            <p className="mt-6 text-gray-500 leading-relaxed max-w-xl">
              Every discarded fragment carries latent strength.
              Our systems exist to unlock it — precisely, repeatedly, and at scale.
            </p>

            {/* DIVIDER + STATEMENT */}
            <div className="mt-14 flex items-center gap-6">
              <div className="h-px w-24 bg-[#00e5ff]" />
              <p className="text-sm tracking-widest text-gray-400">
                EVERY CYCLE SHARPENS OUR EDGE
              </p>
            </div>
          </motion.div>

          {/* RIGHT — FORGE VISUAL */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            viewport={{ once: true }}
            className="relative h-[460px] rounded-3xl border border-white/10
      bg-gradient-to-br from-[#00e5ff18] via-transparent to-transparent
      shadow-[0_0_100px_#00e5ff22]"
          >
            {/* CORE SYMBOL */}
            <motion.div
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="absolute inset-0 flex items-center justify-center"
            >
              <div className="text-7xl tracking-[0.5em] text-[#00e5ff]/30">
                X
              </div>
            </motion.div>

            {/* ORBIT RINGS */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 80, repeat: Infinity, ease: "linear" }}
              className="absolute inset-12 border border-[#00e5ff]/20 rounded-full"
            />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 120, repeat: Infinity, ease: "linear" }}
              className="absolute inset-24 border border-[#00e5ff]/10 rounded-full"
            />

            {/* INNER ENERGY */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,#00e5ff22,transparent_60%)]" />
          </motion.div>

        </div>

        {/* BOTTOM FADE */}
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent to-[#0b0f14]" />
      </section>


      {/* SECTION — FORGE PROCESS (ADVANCED TIMELINE) */}
      <section className="relative py-40 border-t border-white/10 overflow-hidden">

        {/* BACKGROUND GLOW */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,#00e5ff15,transparent_70%)]" />

        <div className="relative z-10 max-w-6xl mx-auto px-6">

          {/* TITLE */}
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="text-center text-3xl md:text-4xl font-bold tracking-widest"
          >
            THE <span className="text-[#00e5ff]">FORGE</span> PROCESS
          </motion.h2>

          {/* TIMELINE */}
          <div className="relative mt-32">

            {/* CENTRAL LINE */}
            <div className="absolute left-1/2 top-0 h-full w-px
        bg-gradient-to-b from-transparent via-[#00e5ff] to-transparent opacity-40
        hidden md:block" />

            {/* STEPS */}
            {[
              {
                step: "01",
                title: "COLLECT",
                desc: "Industrial and post-consumer aluminium enters the MELTRAX system."
              },
              {
                step: "02",
                title: "SORT & PURIFY",
                desc: "Advanced separation removes contaminants and alloys."
              },
              {
                step: "03",
                title: "MELT",
                desc: "Extreme heat eliminates weakness and resets structure."
              },
              {
                step: "04",
                title: "REFORM",
                desc: "Metal is recast with precision control and strength."
              },
              {
                step: "05",
                title: "DEPLOY",
                desc: "High-performance aluminium re-enters the global supply chain."
              },
            ].map((item, index) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, x: index % 2 === 0 ? -80 : 80 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7, ease: "easeOut" }}
                viewport={{ once: true }}
                className={`relative mb-24 grid grid-cols-1 md:grid-cols-2 gap-12 items-center
            ${index % 2 === 0 ? "md:text-right" : ""}
          `}
              >
                {/* CONTENT */}
                <div
                  className={`bg-[#111827] p-10 rounded-2xl border border-white/10
            hover:border-[#00e5ff] hover:shadow-[0_0_40px_#00e5ff55]
            transition-all duration-300
            ${index % 2 === 0 ? "md:col-start-1" : "md:col-start-2"}
          `}
                >
                  <div className="text-[#00e5ff] text-sm tracking-[0.4em]">
                    STEP {item.step}
                  </div>
                  <h3 className="mt-4 text-xl font-semibold tracking-widest">
                    {item.title}
                  </h3>
                  <p className="mt-4 text-gray-400 leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                {/* NODE */}
                <div className="hidden md:flex items-center justify-center">
                  <div className="relative">
                    <div className="w-5 h-5 rounded-full bg-[#00e5ff]
                shadow-[0_0_20px_#00e5ff]" />
                    <div className="absolute inset-0 rounded-full
                animate-ping bg-[#00e5ff]/40" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>


      {/* SECTION — CAPABILITIES (FLAGSHIP) */}
      <section className="relative py-48 bg-gradient-to-b from-[#0b0f14] to-black overflow-hidden">

        {/* BACKGROUND STRUCTURE */}
        <div className="absolute inset-0 opacity-[0.15]
    bg-[linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),
         linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)]
    bg-[size:60px_60px]" />

        {/* SOFT ENERGY GLOW */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,#00e5ff18,transparent_70%)]" />

        <div className="relative z-10 max-w-7xl mx-auto px-6">

          {/* HEADER */}
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-3xl md:text-4xl font-bold tracking-widest">
              BUILT TO <span className="text-[#00e5ff]">DOMINATE</span>
            </h2>

            <p className="mt-6 max-w-3xl mx-auto text-gray-400 text-lg">
              MELTRAX capabilities are engineered as systems — not features —
              delivering resilience, precision, and circular dominance at scale.
            </p>
          </motion.div>

          {/* CAPABILITIES GRID */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{
              hidden: {},
              visible: {
                transition: { staggerChildren: 0.15 }
              }
            }}
            className="mt-32 grid grid-cols-1 md:grid-cols-3 gap-16"
          >
            {[
              {
                title: "High-Grade Aluminium Ingots",
                tag: "MATERIAL OUTPUT",
                desc: "Precision-cast aluminium engineered for strength, purity, and repeat performance.",
                points: ["Tight alloy control", "Low impurity levels", "Consistent batch quality"]
              },
              {
                title: "Industrial Scrap Processing",
                tag: "CORE PROCESS",
                desc: "Advanced separation, melting, and reforming of complex industrial scrap streams.",
                points: ["Multi-stream intake", "Contaminant isolation", "Thermal optimization"]
              },
              {
                title: "Closed-Loop Circular Supply",
                tag: "SYSTEM DESIGN",
                desc: "End-to-end circular systems designed to reduce emissions and maximize reuse.",
                points: ["Supplier integration", "Traceable cycles", "Emission reduction"]
              },
            ].map((item) => (
              <motion.div
                key={item.title}
                variants={{
                  hidden: { opacity: 0, y: 60 },
                  visible: { opacity: 1, y: 0 }
                }}
                whileHover={{ y: -10 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="group relative rounded-3xl p-12
          bg-[#0f1623] border border-white/10
          hover:border-[#00e5ff]
          transition-all duration-300"
              >
                {/* INNER GLOW */}
                <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100
            bg-[radial-gradient(circle_at_top,#00e5ff33,transparent_60%)]
            transition duration-300" />

                {/* CONTENT */}
                <div className="relative z-10">
                  <span className="text-xs tracking-[0.4em] text-gray-500">
                    {item.tag}
                  </span>

                  <h3 className="mt-4 text-xl font-semibold tracking-widest text-[#00e5ff]">
                    {item.title}
                  </h3>

                  <p className="mt-6 text-gray-400 text-sm leading-relaxed">
                    {item.desc}
                  </p>

                  {/* MICRO FEATURES */}
                  <ul className="mt-6 space-y-2 text-sm text-gray-400">
                    {item.points.map(point => (
                      <li key={point} className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#00e5ff]" />
                        {point}
                      </li>
                    ))}
                  </ul>

                  {/* DIVIDER */}
                  <div className="mt-8 h-px w-20 bg-[#00e5ff]" />
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* WHY IT MATTERS */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            viewport={{ once: true }}
            className="mt-40 max-w-4xl mx-auto text-center"
          >
            <p className="text-gray-400 text-lg leading-relaxed">
              These capabilities don’t exist in isolation.
              They form a closed industrial loop — designed to scale,
              adapt, and outperform linear recycling models.
            </p>

            <div className="mt-10 flex justify-center">
              <div className="h-px w-40 bg-[#00e5ff]" />
            </div>
          </motion.div>

        </div>
      </section>



      {/* SECTION 4 — SUSTAINABILITY (FLAGSHIP) */}
      <section className="relative py-48 overflow-hidden">

        {/* BACKGROUND ENERGY */}
        <motion.div
          aria-hidden
          className="absolute inset-0"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1.2 }}
          viewport={{ once: true }}
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,#00e5ff20,transparent_65%)]" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0b0f14]/90 via-transparent to-black" />
        </motion.div>

        {/* ORBIT RINGS */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="absolute w-[600px] h-[600px] border border-[#00e5ff]/10 rounded-full animate-spin-slow" />
          <div className="absolute w-[420px] h-[420px] border border-[#00e5ff]/20 rounded-full animate-spin-reverse-slow" />
        </div>

        {/* CONTENT */}
        <motion.div
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          viewport={{ once: true }}
          className="relative z-10 max-w-7xl mx-auto px-6"
        >
          {/* HEADER */}
          <div className="text-center">
            <span className="text-xs tracking-[0.5em] text-gray-500">
              SUSTAINABILITY
            </span>

            <h2 className="mt-8 text-4xl md:text-5xl font-extrabold tracking-widest text-[#00e5ff]
        drop-shadow-[0_0_30px_#00e5ff55]">
              CIRCULAR BY DESIGN
            </h2>

            <p className="mt-10 max-w-3xl mx-auto text-gray-400 text-lg leading-relaxed">
              Sustainability isn’t a department — it’s our architecture.
              MELTRAX is engineered from the ground up to regenerate metal,
              energy, and industrial value in continuous loops.
            </p>
          </div>

          {/* PRINCIPLES GRID */}
          <div className="mt-32 grid grid-cols-1 md:grid-cols-3 gap-14">
            {[
              {
                title: "ENGINEERED CIRCULARITY",
                desc: "Every system is designed to return material back into production without degradation."
              },
              {
                title: "ENERGY INTELLIGENCE",
                desc: "Optimized thermal cycles reduce energy loss while maximizing output efficiency."
              },
              {
                title: "INFINITE LIFECYCLE",
                desc: "Aluminium doesn’t expire. We design processes that respect its permanence."
              },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: index * 0.15 }}
                viewport={{ once: true }}
                className="relative group rounded-3xl p-12
          bg-[#0f1623] border border-white/10
          hover:border-[#00e5ff]
          transition-all duration-300"
              >
                {/* INNER GLOW */}
                <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100
            bg-[radial-gradient(circle_at_top,#00e5ff33,transparent_60%)]
            transition" />

                <div className="relative z-10">
                  <h3 className="text-lg font-semibold tracking-widest text-[#00e5ff]">
                    {item.title}
                  </h3>
                  <p className="mt-6 text-gray-400 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* DIVIDER */}
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="mt-32 mx-auto h-px w-56 bg-[#00e5ff]"
          />

          {/* MANIFESTO STATEMENT */}
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            viewport={{ once: true }}
            className="mt-16 text-center text-gray-300 text-xl max-w-3xl mx-auto leading-relaxed"
          >
            We don’t manage waste.
            We architect metal’s return — endlessly, deliberately, and at scale.
          </motion.p>
        </motion.div>
      </section>



    </main>
  )
}
