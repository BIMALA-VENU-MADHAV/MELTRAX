import { Link } from "react-router-dom"

export default function Footer() {
  return (
    <footer className="relative bg-[#0a0d12] text-gray-400 overflow-hidden">

      {/* TOP DIVIDER GLOW (SUBTLE, BODY-CONSISTENT) */}
      <div className="absolute inset-x-0 top-0 h-px 
        bg-gradient-to-r from-transparent via-[#00e5ff55] to-transparent" />

      {/* VERY SOFT DEPTH GRADIENT */}
      <div className="absolute inset-0 
        bg-gradient-to-t from-black/40 via-transparent to-transparent" />

      {/* CONTENT */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20 
        grid grid-cols-1 md:grid-cols-4 gap-12">

        {/* BRAND */}
        <div>
          <h2 className="text-[#00e5ff] text-lg font-bold tracking-[0.35em]">
            M E L T R A X
          </h2>

          <p className="mt-6 text-sm leading-relaxed text-gray-400 max-w-sm">
            Forged from fire. Built to dominate.
            MELTRAX redefines aluminium recycling through power,
            precision, and circular innovation.
          </p>
        </div>

        {/* NAVIGATION */}
        <div>
          <h3 className="text-white text-sm font-semibold tracking-widest mb-6">
            NAVIGATION
          </h3>
          <ul className="space-y-4 text-sm">
            {[
              { name: "Home", path: "/" },
              { name: "About Us", path: "/about" },
              { name: "Sustainability", path: "/sustainability" },
              { name: "Shop", path: "/shop" },
            ].map((item) => (
              <li key={item.name}>
                <Link
                  to={item.path}
                  className="hover:text-[#00e5ff] transition-colors duration-300"
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* SUPPORT */}
        <div>
          <h3 className="text-white text-sm font-semibold tracking-widest mb-6">
            SUPPORT
          </h3>
          <ul className="space-y-4 text-sm">
            {["Contact Us", "FAQs", "Shipping & Returns", "Privacy Policy"].map(
              (item) => (
                <li
                  key={item}
                  className="hover:text-[#00e5ff] transition-colors cursor-pointer"
                >
                  {item}
                </li>
              )
            )}
          </ul>
        </div>

        {/* CONNECT */}
        <div>
          <h3 className="text-white text-sm font-semibold tracking-widest mb-6">
            CONNECT
          </h3>

          <p className="text-sm mb-4">
            contact@meltrax.com
          </p>

          <div className="flex gap-4 mt-6">
            {[
              { label: "X", href: "https://x.com/meltrax", external: true },
              { label: "🔐", href: "/secretcode", external: false },
              { label: "IN", href: "https://linkedin.com/company/meltrax", external: true },
            ].map((item) =>
              item.external ? (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 flex items-center justify-center
          border border-white/10 rounded-full
          hover:border-[#00e5ff] hover:text-[#00e5ff]
          transition-all duration-300"
                >
                  {item.label}
                </a>
              ) : (
                <Link
                  key={item.label}
                  to={item.href}
                  className="w-10 h-10 flex items-center justify-center
          border border-white/10 rounded-full
          hover:border-[#00e5ff] hover:text-[#00e5ff]
          transition-all duration-300"
                >
                  {item.label}
                </Link>
              )
            )}
          </div>
        </div>
      </div>

      {/* BOTTOM BAR */}
      <div className="relative z-10 border-t border-white/5 py-6 
        text-center text-xs text-gray-500">
        © {new Date().getFullYear()} MELTRAX. Metal Never Dies.
      </div>
    </footer>
  )
}
