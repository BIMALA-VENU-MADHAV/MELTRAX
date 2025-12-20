import { useNavigate } from "react-router-dom";
import { useAudio } from "../context/AudioContext";

const MODES = [
  {
    id: "ai",
    title: "SYSTEM AI",
    subtitle: "SOLO MATCH",
    route: "/ai12",
    active: true,
  },
  {
    id: "local",
    title: "LOCAL 1V1",
    subtitle: "DUAL CONTROL",
    route: "/x9f1",
    active: true,
  },
];

export default function GameModeSelect() {
  const navigate = useNavigate();
  const { muted, toggleMute } = useAudio();

  return (
    <div className="min-h-screen bg-[#020617] flex items-center justify-center px-6">

      {/* Content Wrapper */}
      <div className="relative w-full max-w-md space-y-12">

        {/* 🔊 Speaker Icon (RESPONSIVE & CORRECT) */}
        <button
          onClick={toggleMute}
          className="
            absolute -right-12 top-1/2 -translate-y-1/2
            md:-right-16
            text-gray-400 hover:text-sky-400
            transition-all duration-200
            hover:drop-shadow-[0_0_10px_rgba(56,189,248,0.55)]
            active:scale-90
          "
          aria-label="Toggle sound"
        >
          {muted ? (
            // 🔇 Muted
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
              <path
                d="M3 9v6h4l5 5V4L7 9H3z"
                stroke="currentColor"
                strokeWidth="1.5"
              />
              <line x1="16" y1="8" x2="22" y2="16" stroke="currentColor" strokeWidth="1.5" />
              <line x1="22" y1="8" x2="16" y2="16" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          ) : (
            // 🔊 Sound On
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
              <path
                d="M3 9v6h4l5 5V4L7 9H3z"
                stroke="currentColor"
                strokeWidth="1.5"
              />
              <path
                d="M16 8a5 5 0 010 8"
                stroke="currentColor"
                strokeWidth="1.5"
              />
            </svg>
          )}
        </button>

        {/* Header */}
        <div className="text-center space-y-3">
          <h1 className="text-2xl font-bold tracking-widest text-white">
            TIC · TAC · TOE
          </h1>
          <p className="text-xs tracking-[0.35em] text-gray-400">
            SELECT MODE
          </p>
        </div>

        {/* Mode Cards */}
        <div className="space-y-4">
          {MODES.map((mode) => (
            <button
              key={mode.id}
              onClick={() => navigate(mode.route)}
              className="
                w-full text-left px-6 py-5 rounded-xl
                bg-slate-900/80 border border-slate-700
                transition-all duration-300
                hover:border-sky-500
                hover:shadow-[0_0_30px_rgba(56,189,248,0.2)]
              "
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold tracking-widest text-white">
                    {mode.title}
                  </p>
                  <p className="text-xs tracking-[0.3em] text-gray-400 mt-1">
                    {mode.subtitle}
                  </p>
                </div>
                <span className="text-sky-400 text-xl">→</span>
              </div>
            </button>
          ))}
        </div>

        {/* Footer */}
        <p className="text-center text-[10px] tracking-[0.4em] text-gray-500">
          SYSTEM READY
        </p>
      </div>
    </div>
  );
}
