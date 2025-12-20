import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAudio } from "../context/AudioContext";

export default function PasswordGate() {
  const [value, setValue] = useState("");
  const navigate = useNavigate();
  const { play, stop } = useAudio();

   
  useEffect(() => {
    stop();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (value === "luffy") {
      play();             
      navigate("/x9f2");  
    } else {
      setValue("");
    }
  };

  return (
    <div className="min-h-screen bg-[#020617] flex items-center justify-center relative overflow-hidden px-6">

      {/* Pulsing Blue Aura */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[520px] h-[520px] bg-sky-500/20 blur-[140px] rounded-full aura-pulse" />
      </div>

      {/* System Frame */}
      <form
        onSubmit={handleSubmit}
        className="
          relative z-10 w-full max-w-sm
          border border-sky-500/30
          bg-black/40 backdrop-blur-sm
          px-8 py-12
        "
      >
        {/* Top Energy Line */}
        <div className="absolute top-0 left-0 h-[2px] w-full bg-gradient-to-r from-transparent via-sky-400 to-transparent" />

        {/* Header */}
        <div className="text-center space-y-3">
          <h1 className="text-2xl font-bold text-sky-400 tracking-widest">
            SYSTEM
          </h1>
          <p className="text-xs tracking-[0.35em] text-gray-400">
            AUTHORIZATION REQUIRED
          </p>
        </div>

        {/* Input */}
        <div className="mt-12 relative">
          <input
            type="password"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            className="
              w-full bg-transparent
              border-0 border-b-2 border-sky-500/40
              py-3 text-center
              text-sky-100 text-lg
              tracking-[0.45em]
              focus:outline-none
              focus:border-sky-400
              transition-colors
            "
          />

          {/* Energy Core */}
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-sky-400/70 blur-sm" />
        </div>

        {/* Action */}
        <button
          type="submit"
          className="
            mt-12 w-full py-3
            text-sm font-semibold tracking-[0.4em]
            text-black
            bg-sky-400
            hover:bg-sky-300
            transition-colors
          "
        >
          CONFIRM
        </button>

        {/* System Code */}
        <div className="mt-10 text-center text-[10px] tracking-[0.6em] text-sky-500/40">
          001-LOCKED-SYS
        </div>
      </form>
    </div>
  );
}
