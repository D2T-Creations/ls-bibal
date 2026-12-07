"use client";

import { useState, useEffect } from "react";
import { Play, Square, Volume2 } from "lucide-react";

interface RecitationButtonProps {
  sanskrit: string;
  english: string;
  compact?: boolean;
}

export function RecitationButton({
  sanskrit,
  english,
  compact = false,
}: RecitationButtonProps) {
  const [speaking, setSpeaking] = useState(false);

  useEffect(() => {
    return () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const handleToggle = () => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;

    if (speaking) {
      window.speechSynthesis.cancel();
      setSpeaking(false);
      return;
    }

    window.speechSynthesis.cancel();

    const voices = window.speechSynthesis.getVoices();
    const hindiVoice = voices.find(
      (v) => v.lang.toLowerCase().includes("hi") || v.lang.toLowerCase().includes("sa")
    );

    const utterance = new SpeechSynthesisUtterance(
      hindiVoice ? sanskrit : english
    );
    if (hindiVoice) {
      utterance.voice = hindiVoice;
      utterance.lang = hindiVoice.lang;
      utterance.rate = 0.86;
    } else {
      utterance.lang = "en-IN";
      utterance.rate = 0.92;
    }

    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);

    setSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      className={`inline-flex items-center gap-2 rounded-full font-semibold transition-all cursor-pointer ${
        compact
          ? "bg-white/12 px-3 py-1.5 text-xs text-[#FDF6E8] hover:bg-white/20"
          : "bg-[#F0C878] px-4 py-2 text-xs text-[#3A1A0F] shadow-sm hover:bg-[#f5d38c]"
      }`}
    >
      {speaking ? (
        <>
          <Square className="h-3.5 w-3.5 fill-current" />
          <span>Stop</span>
        </>
      ) : (
        <>
          <Play className="h-3.5 w-3.5 fill-current" />
          <span>Listen</span>
          <span className="opacity-75 font-mono text-[11px]">0:10</span>
          {!compact && <Volume2 className="h-3.5 w-3.5 opacity-75" />}
        </>
      )}
    </button>
  );
}
