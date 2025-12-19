import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Link } from "react-router-dom"
import { NavLink } from "react-router-dom"


export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="relative w-full bg-[#0b0f14] text-white overflow-hidden">

      {/* Glow Background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#00e5ff22,transparent_60%)]" />

      {/* NAVBAR */}
      <nav className="relative z-10 max-w-7xl mx-auto px-6 py-6 flex items-center justify-between">

        {/* LOGO */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          whileHover={{
            scale: 1.05,
            filter: "drop-shadow(0 0 20px #00e5ff)",
          }}
          className="flex items-center gap-4 cursor-pointer"
        >
          {/* ICON */}
          <motion.img
            src="/sword.svg"
            alt="MELTRAX Logo"
            className="w-8 h-8 md:w-10 md:h-10"
            animate={{
              filter: [
                "drop-shadow(0 0 6px #00e5ff55)",
                "drop-shadow(0 0 14px #00e5ff99)",
                "drop-shadow(0 0 6px #00e5ff55)",
              ],
            }}
            transition={{
              duration: 2.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />

          {/* TEXT */}
          <span
            className="text-xl md:text-2xl font-bold tracking-[0.4em]
    text-[#00e5ff]"
          >
            M E L T R A X
          </span>
        </motion.div>

        {/* NAV LINKS (DESKTOP) */}
        <ul className="hidden md:flex items-center gap-10 text-sm uppercase tracking-widest text-gray-300">
          {[
            { name: "Home", path: "/" },
            { name: "About Us", path: "/about" },
            { name: "Sustainability", path: "/sustainability" },
            { name: "Contact Us", path: "/contact" },
          ].map((item) => (
            <li key={item.name}>
              <NavLink
                to={item.path}
                className={({ isActive }) =>
                  `relative cursor-pointer transition-all duration-300
           ${isActive ? "text-[#00e5ff]" : "text-gray-300 hover:text-[#00e5ff]"}
           after:absolute after:-bottom-2 after:left-0 after:h-[2px]
           after:bg-[#00e5ff] after:transition-all after:duration-300
           ${isActive ? "after:w-full" : "after:w-0 hover:after:w-full"}`
                }
              >
                {item.name}
              </NavLink>
            </li>
          ))}
        </ul>


        {/* LOGIN BUTTON (DESKTOP) */}
        <Link to="/login" className="hidden md:inline-flex items-center gap-2 px-6 py-2 text-sm font-semibold 
        text-[#00e5ff] border border-[#00e5ff] rounded-full
        hover:bg-[#00e5ff] hover:text-black
        transition-all duration-300
        shadow-[0_0_20px_#00e5ff33] hover:shadow-[0_0_30px_#00e5ff88]">Login</Link>



        {/* MOBILE MENU ICON */}
        <div
          className="md:hidden text-[#00e5ff] text-3xl cursor-pointer select-none"
          onClick={() => setIsMenuOpen(true)}
        >
          ☰
        </div>
      </nav>

      {/* 🔥 ANIMATED MOBILE MENU */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            {/* BACKDROP */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm"
              onClick={() => setIsMenuOpen(false)}
            />

            {/* SLIDE-IN PANEL */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
              className="fixed top-0 right-0 z-50 h-full w-[85%] max-w-sm
              bg-[#0b0f14] border-l border-white/10
              flex flex-col px-8 py-10"
            >
              {/* CLOSE BUTTON */}
              <div
                className="self-end text-[#00e5ff] text-3xl cursor-pointer"
                onClick={() => setIsMenuOpen(false)}
              >
                ✕
              </div>

              {/* LINKS */}
              <ul className="mt-20 flex flex-col gap-10 text-lg tracking-widest text-gray-300">
                {["Home", "About Us", "Sustainability", "Contact Us"].map((item) => (
                  <li
                    key={item}
                    className="hover:text-[#00e5ff] transition cursor-pointer"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item}
                  </li>
                ))}
              </ul>

              {/* ACTION BUTTON */}
              <Link to="/login" onClick={() => setIsMenuOpen(false)} className="mt-auto text-center px-8 py-4 bg-[#00e5ff]
              text-black font-bold rounded-full shadow-[0_0_30px_#00e5ff88]">Login</Link>

            </motion.div>
          </>
        )}
      </AnimatePresence>

    </header>
  )
}