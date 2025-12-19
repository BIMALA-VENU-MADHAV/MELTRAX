import { useState } from "react"

export default function Login() {
  const [mode, setMode] = useState("login") // "login" | "register"

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0b0f14] px-6 text-white relative overflow-hidden">

      {/* BACKGROUND GLOW */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#00e5ff22,transparent_60%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,#00e5ff18,transparent_60%)]" />

      {/* AUTH CARD */}
      <div
        className="relative z-10 w-full max-w-md bg-[#0f1623]
        border border-white/10 rounded-2xl p-10
        shadow-[0_0_60px_#00e5ff22]"
      >
        {/* LOGO */}
        <div className="text-center mb-10">
          <h1 className="text-xl font-bold tracking-[0.4em] text-[#00e5ff]
            drop-shadow-[0_0_12px_#00e5ff88]">
            M E L T R A X
          </h1>
          <p className="mt-4 text-gray-400 text-sm">
            {mode === "login"
              ? "Forge your access. Dominate responsibly."
              : "Create your account. Enter the forge."}
          </p>
        </div>

        {/* FORM */}
        <form className="space-y-6">

          {/* NAME (REGISTER ONLY) */}
          {mode === "register" && (
            <div>
              <label className="block text-xs uppercase tracking-widest text-gray-400 mb-2">
                Full Name
              </label>
              <input
                type="text"
                placeholder="Enter your full name"
                className="w-full px-4 py-3 bg-[#0b0f14]
                border border-white/10 rounded-lg
                text-white placeholder-gray-500
                focus:outline-none focus:border-[#00e5ff]
                focus:shadow-[0_0_20px_#00e5ff55]
                transition"
              />
            </div>
          )}

          {/* EMAIL */}
          <div>
            <label className="block text-xs uppercase tracking-widest text-gray-400 mb-2">
              Email
            </label>
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full px-4 py-3 bg-[#0b0f14]
              border border-white/10 rounded-lg
              text-white placeholder-gray-500
              focus:outline-none focus:border-[#00e5ff]
              focus:shadow-[0_0_20px_#00e5ff55]
              transition"
            />
          </div>

          {/* PASSWORD */}
          <div>
            <label className="block text-xs uppercase tracking-widest text-gray-400 mb-2">
              Password
            </label>
            <input
              type="password"
              placeholder="Enter your password"
              className="w-full px-4 py-3 bg-[#0b0f14]
              border border-white/10 rounded-lg
              text-white placeholder-gray-500
              focus:outline-none focus:border-[#00e5ff]
              focus:shadow-[0_0_20px_#00e5ff55]
              transition"
            />
          </div>

          {/* CONFIRM PASSWORD (REGISTER ONLY) */}
          {mode === "register" && (
            <div>
              <label className="block text-xs uppercase tracking-widest text-gray-400 mb-2">
                Confirm Password
              </label>
              <input
                type="password"
                placeholder="Re-enter your password"
                className="w-full px-4 py-3 bg-[#0b0f14]
                border border-white/10 rounded-lg
                text-white placeholder-gray-500
                focus:outline-none focus:border-[#00e5ff]
                focus:shadow-[0_0_20px_#00e5ff55]
                transition"
              />
            </div>
          )}

          {/* REMEMBER / TERMS */}
          {mode === "login" ? (
            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 text-gray-400 cursor-pointer">
                <input type="checkbox" className="accent-[#00e5ff]" />
                Remember me
              </label>
              <span className="text-gray-400 hover:text-[#00e5ff] transition cursor-pointer">
                Forgot password?
              </span>
            </div>
          ) : (
            <label className="flex items-start gap-3 text-sm text-gray-400">
              <input type="checkbox" className="accent-[#00e5ff] mt-1" />
              I agree to the{" "}
              <span className="text-[#00e5ff] cursor-pointer">
                Terms & Conditions
              </span>
            </label>
          )}

          {/* SUBMIT BUTTON */}
          <button
            type="submit"
            className="w-full mt-6 px-6 py-3 bg-[#00e5ff] text-black
            font-bold tracking-wide rounded-full
            hover:scale-[1.02] transition-all duration-300
            shadow-[0_0_30px_#00e5ff88]"
          >
            {mode === "login" ? "Login" : "Create Account"}
          </button>
        </form>

        {/* TOGGLE */}
        <p className="mt-10 text-center text-sm text-gray-400">
          {mode === "login" ? (
            <>
              New to MELTRAX?{" "}
              <span
                onClick={() => setMode("register")}
                className="text-[#00e5ff] cursor-pointer hover:underline"
              >
                Create account
              </span>
            </>
          ) : (
            <>
              Already have an account?{" "}
              <span
                onClick={() => setMode("login")}
                className="text-[#00e5ff] cursor-pointer hover:underline"
              >
                Login
              </span>
            </>
          )}
        </p>
      </div>
    </div>
  )
}
