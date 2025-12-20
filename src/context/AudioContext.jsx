import { createContext, useContext, useRef, useState, useEffect } from "react";

const AudioContext = createContext();

export function AudioProvider({ children }) {
  const audioRef = useRef(null);
  const [muted, setMuted] = useState(
    localStorage.getItem("muted") === "true"
  );

  useEffect(() => {
    audioRef.current = new Audio("/audio.mpeg");
    audioRef.current.loop = true;
    audioRef.current.volume = 0.4;
    audioRef.current.muted = muted;
  }, []);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.muted = muted;
    }
  }, [muted]);

  const play = () => {
    if (!audioRef.current) return;
    audioRef.current.play().catch(() => {});
  };

  const stop = () => {
    if (!audioRef.current) return;
    audioRef.current.pause();
    audioRef.current.currentTime = 0;
  };

  const toggleMute = () => {
    const next = !muted;
    setMuted(next);
    localStorage.setItem("muted", next);
  };

  return (
    <AudioContext.Provider value={{ play, stop, muted, toggleMute }}>
      {children}
    </AudioContext.Provider>
  );
}

export const useAudio = () => {
  const ctx = useContext(AudioContext);
  if (!ctx) {
    throw new Error("useAudio must be used inside AudioProvider");
  }
  return ctx;
};
