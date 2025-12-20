import { useState } from "react";
import { useAudio } from "../context/AudioContext";


const WIN_PATTERNS = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

export default function Secret() {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [xTurn, setXTurn] = useState(true);
  const { muted, toggleMute } = useAudio();

  const winner = getWinner(board);

  function handleClick(index) {
    if (board[index] || winner) return;

    const copy = [...board];
    copy[index] = xTurn ? "X" : "O";
    setBoard(copy);
    setXTurn(!xTurn);
  }

  function reset() {
    setBoard(Array(9).fill(null));
    setXTurn(true);
  }

  return (
     <div className="min-h-screen bg-[#020617] flex items-center justify-center px-6 screen-enter">

      {/* Game Container */}
      <div className="relative w-full max-w-sm space-y-10">

        {/* 🔊 Speaker Icon (RESPONSIVE & CONSISTENT) */}
        <button
          onClick={toggleMute}
          className="
            absolute top-4 right-4
            md:top-1/2 md:-right-14 md:-translate-y-1/2
            z-50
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
              <line
                x1="16"
                y1="8"
                x2="22"
                y2="16"
                stroke="currentColor"
                strokeWidth="1.5"
              />
              <line
                x1="22"
                y1="8"
                x2="16"
                y2="16"
                stroke="currentColor"
                strokeWidth="1.5"
              />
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
        <div className="text-center space-y-2">
          <h1 className="text-2xl font-bold tracking-widest text-white">
            TIC · TAC · TOE
          </h1>
          <p className="text-xs tracking-[0.3em] text-gray-400">
            SYSTEM MATCH
          </p>
        </div>

        {/* Board */}
        <div className="grid grid-cols-3 gap-3">
          {board.map((cell, i) => (
            <button
              key={i}
              onClick={() => handleClick(i)}
              className={`
                aspect-square rounded-xl
                bg-slate-900/80 backdrop-blur
                border border-slate-700
                text-4xl font-bold
                flex items-center justify-center
                transition-all duration-200
                hover:border-sky-500
                ${cell === "X" ? "text-sky-400" : ""}
                ${cell === "O" ? "text-gray-200" : ""}
                ${winner?.line.includes(i)
                  ? "shadow-[0_0_25px_rgba(56,189,248,0.6)] border-sky-400"
                  : ""}
              `}
            >
              {cell}
            </button>
          ))}
        </div>

        {/* Status */}
        <div className="text-center space-y-4">
          {winner ? (
            <p className="text-sky-400 tracking-widest text-sm">
              {winner.player} WINS
            </p>
          ) : board.every(Boolean) ? (
            <p className="text-gray-400 tracking-widest text-sm">
              DRAW
            </p>
          ) : (
            <p className="text-gray-400 tracking-widest text-sm">
              TURN · {xTurn ? "X" : "O"}
            </p>
          )}

          <button
            onClick={reset}
            className="
              text-xs tracking-[0.4em]
              text-gray-400
              hover:text-sky-400
              transition-colors
            "
          >
            RESET
          </button>
        </div>

      </div>
    </div>
  );
}

function getWinner(board) {
  for (let pattern of WIN_PATTERNS) {
    const [a, b, c] = pattern;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return { player: board[a], line: pattern };
    }
  }
  return null;
}
