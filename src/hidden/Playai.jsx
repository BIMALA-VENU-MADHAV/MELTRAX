import { useEffect, useState } from "react";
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

const DIFFICULTIES = ["Easy", "Normal", "Hard"];

export default function Playai() {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [playerTurn, setPlayerTurn] = useState(true);
  const [difficulty, setDifficulty] = useState("Hard");

  const { muted, toggleMute } = useAudio();

  const winner = getWinner(board);
  const isDraw = board.every(Boolean) && !winner;

  // AI move
  useEffect(() => {
    if (!playerTurn && !winner) {
      const move = getAIMove(board, difficulty);
      setTimeout(() => makeMove(move), 400);
    }
  }, [playerTurn, winner, difficulty]);

  function makeMove(index) {
    if (board[index] || winner) return;
    const next = [...board];
    next[index] = playerTurn ? "X" : "O";
    setBoard(next);
    setPlayerTurn(!playerTurn);
  }

  function handleClick(index) {
    if (!playerTurn || board[index] || winner) return;
    makeMove(index);
  }

  function reset() {
    setBoard(Array(9).fill(null));
    setPlayerTurn(true);
  }

  return (
    <div className="min-h-screen bg-[#020617] flex items-center justify-center px-6 screen-enter">

      {/* Game Container */}
      <div className="relative w-full max-w-sm space-y-10">

        {/* 🔊 Speaker Icon */}
        <button
          onClick={toggleMute}
          className="
            absolute top-4 right-4
            md:top-1/2 md:-right-14 md:-translate-y-1/2
            text-gray-400 hover:text-sky-400
            transition-all duration-200
            hover:drop-shadow-[0_0_10px_rgba(56,189,248,0.55)]
            active:scale-90
          "
          aria-label="Toggle sound"
        >
          {muted ? (
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
              <path d="M3 9v6h4l5 5V4L7 9H3z" stroke="currentColor" strokeWidth="1.5" />
              <line x1="16" y1="8" x2="22" y2="16" stroke="currentColor" strokeWidth="1.5" />
              <line x1="22" y1="8" x2="16" y2="16" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          ) : (
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
              <path d="M3 9v6h4l5 5V4L7 9H3z" stroke="currentColor" strokeWidth="1.5" />
              <path d="M16 8a5 5 0 010 8" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          )}
        </button>

        {/* Header */}
        <div className="text-center space-y-2">
          <h1 className="text-2xl font-bold tracking-widest text-white">
            TIC · TAC · TOE
          </h1>
          <p className="text-xs tracking-[0.35em] text-gray-400">
            SYSTEM AI
          </p>
        </div>

        {/* Difficulty Selector */}
        <div className="flex justify-center gap-2">
          {DIFFICULTIES.map((level) => (
            <button
              key={level}
              onClick={() => {
                setDifficulty(level);
                reset();
              }}
              className={`
                px-4 py-2 text-xs tracking-widest rounded-lg border
                transition-all duration-300
                ${
                  difficulty === level
                    ? "border-sky-400 text-sky-400 shadow-[0_0_15px_rgba(56,189,248,0.4)]"
                    : "border-slate-700 text-gray-400 hover:border-sky-500"
                }
              `}
            >
              {level.toUpperCase()}
            </button>
          ))}
        </div>

        {/* Board */}
        <div className="grid grid-cols-3 gap-3">
          {board.map((cell, i) => (
            <button
              key={i}
              onClick={() => handleClick(i)}
              className={`
                aspect-square rounded-xl
                bg-slate-900/80
                border border-slate-700
                flex items-center justify-center
                text-4xl font-bold
                transition-all duration-200
                hover:border-sky-500
                ${cell === "X" ? "text-sky-400" : ""}
                ${cell === "O" ? "text-gray-200" : ""}
                ${
                  winner?.line.includes(i)
                    ? "border-sky-400 shadow-[0_0_25px_rgba(56,189,248,0.6)]"
                    : ""
                }
              `}
            >
              {cell}
            </button>
          ))}
        </div>

        {/* Status + Reset */}
        <div className="text-center space-y-4">
          {winner ? (
            <p className="text-sky-400 tracking-widest text-sm">
              {winner.player} WINS
            </p>
          ) : isDraw ? (
            <p className="text-gray-400 tracking-widest text-sm">
              DRAW
            </p>
          ) : (
            <p className="text-gray-400 tracking-widest text-sm">
              TURN · {playerTurn ? "X" : "O"}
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

/* =====================
   AI LOGIC
===================== */

function getAIMove(board, difficulty) {
  const empty = board
    .map((v, i) => (v === null ? i : null))
    .filter((v) => v !== null);

  if (difficulty === "Easy") {
    return empty[Math.floor(Math.random() * empty.length)];
  }

  if (difficulty === "Normal") {
    return Math.random() < 0.7
      ? getBestMove(board)
      : empty[Math.floor(Math.random() * empty.length)];
  }

  return getBestMove(board);
}

function getBestMove(board) {
  let bestScore = -Infinity;
  let move = null;

  board.forEach((cell, index) => {
    if (!cell) {
      board[index] = "O";
      const score = minimax(board, 0, false);
      board[index] = null;
      if (score > bestScore) {
        bestScore = score;
        move = index;
      }
    }
  });

  return move;
}

function minimax(board, depth, isMaximizing) {
  const result = getWinner(board);
  if (result?.player === "O") return 10 - depth;
  if (result?.player === "X") return depth - 10;
  if (board.every(Boolean)) return 0;

  if (isMaximizing) {
    let best = -Infinity;
    board.forEach((cell, i) => {
      if (!cell) {
        board[i] = "O";
        best = Math.max(best, minimax(board, depth + 1, false));
        board[i] = null;
      }
    });
    return best;
  } else {
    let best = Infinity;
    board.forEach((cell, i) => {
      if (!cell) {
        board[i] = "X";
        best = Math.min(best, minimax(board, depth + 1, true));
        board[i] = null;
      }
    });
    return best;
  }
}

function getWinner(board) {
  for (let line of WIN_PATTERNS) {
    const [a, b, c] = line;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return { player: board[a], line };
    }
  }
  return null;
}
