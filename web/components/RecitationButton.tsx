"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { Play, Square, Volume2 } from "lucide-react";

interface RecitationButtonProps {
  verseRef?: string;
  sanskrit: string;
  english: string;
  compact?: boolean;
}

export function RecitationButton({
  verseRef,
  sanskrit,
  english,
  compact = false,
}: RecitationButtonProps) {
  const [playing, setPlaying] = useState(false);
  const [durationSec, setDurationSec] = useState<number | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const stopAll = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setPlaying(false);
  }, []);

  useEffect(() => {
    return () => {
      stopAll();
    };
  }, [stopAll]);

  const fallbackSpeech = useCallback(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      setPlaying(false);
      return;
    }
    window.speechSynthesis.cancel();
    const voices = window.speechSynthesis.getVoices();
    const hindiVoice = voices.find(
      (v) =>
        v.lang.toLowerCase().includes("hi") ||
        v.lang.toLowerCase().includes("sa")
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
    utterance.onend = () => setPlaying(false);
    utterance.onerror = () => setPlaying(false);
    setPlaying(true);
    window.speechSynthesis.speak(utterance);
  }, [sanskrit, english]);

  const handleToggle = async () => {
    if (playing) {
      stopAll();
      return;
    }

    if (verseRef) {
      const normalizedRef = verseRef.replace("-", ".").trim();
      const src = `/audio/recitation/${normalizedRef}.mp3`;
      try {
        if (!audioRef.current || audioRef.current.dataset.ref !== normalizedRef) {
          if (audioRef.current) {
            audioRef.current.pause();
          }
          const el = new Audio(src);
          el.dataset.ref = normalizedRef;
          el.onloadedmetadata = () => {
            if (Number.isFinite(el.duration) && el.duration > 0) {
              setDurationSec(Math.round(el.duration));
            }
          };
          el.onended = () => setPlaying(false);
          el.onerror = () => {
            setPlaying(false);
            fallbackSpeech();
          };
          audioRef.current = el;
        }
        setPlaying(true);
        await audioRef.current.play();
        return;
      } catch {
        setPlaying(false);
        fallbackSpeech();
        return;
      }
    }

    fallbackSpeech();
  };

  const formattedTime =
    durationSec !== null
      ? `${Math.floor(durationSec / 60)}:${String(durationSec % 60).padStart(2, "0")}`
      : "MP3";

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
      {playing ? (
        <>
          <Square className="h-3.5 w-3.5 fill-current" />
          <span>Stop</span>
        </>
      ) : (
        <>
          <Play className="h-3.5 w-3.5 fill-current" />
          <span>Listen</span>
          <span className="opacity-80 font-mono text-[11px]">{formattedTime}</span>
          {!compact && <Volume2 className="h-3.5 w-3.5 opacity-80" />}
        </>
      )}
    </button>
  );
}
