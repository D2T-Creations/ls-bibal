"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { Play, Pause, Volume2 } from "lucide-react";

const AUDIO_BASE_URL =
  "https://raw.githubusercontent.com/D2T-Creations/ls-bibal/main/audio";

export function getAudioUrlForReference(reference: string): string | null {
  const match = reference.match(/(\d+)\.(\d+)/);
  if (!match) return null;
  return `${AUDIO_BASE_URL}/${match[1]}.${match[2]}.mp3`;
}

function formatClock(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds <= 0) return "0:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${String(secs).padStart(2, "0")}`;
}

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
  const [loading, setLoading] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [usingSpeechFallback, setUsingSpeechFallback] = useState(false);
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
    setLoading(false);
    setCurrentTime(0);
  }, []);

  useEffect(() => {
    return () => {
      stopAll();
    };
  }, [stopAll]);

  useEffect(() => {
    stopAll();
    setDuration(0);
    setUsingSpeechFallback(false);
    audioRef.current = null;
  }, [verseRef, stopAll]);

  const fallbackSpeech = useCallback(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      setPlaying(false);
      setLoading(false);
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
    utterance.onstart = () => {
      setLoading(false);
      setPlaying(true);
    };
    utterance.onend = () => {
      setPlaying(false);
      setCurrentTime(0);
    };
    utterance.onerror = () => {
      setPlaying(false);
      setLoading(false);
    };
    setUsingSpeechFallback(true);
    setLoading(false);
    setPlaying(true);
    window.speechSynthesis.speak(utterance);
  }, [sanskrit, english]);

  const ensureAudioElement = useCallback(() => {
    const src = verseRef ? getAudioUrlForReference(verseRef) : null;
    if (!src || !verseRef) return null;
    const normalizedRef = verseRef.replace("-", ".").trim();

    if (audioRef.current && audioRef.current.dataset.ref === normalizedRef) {
      return audioRef.current;
    }

    if (audioRef.current) {
      audioRef.current.pause();
    }

    const el = new Audio(src);
    el.preload = "metadata";
    el.dataset.ref = normalizedRef;

    el.onloadedmetadata = () => {
      if (Number.isFinite(el.duration) && el.duration > 0) {
        setDuration(el.duration);
      }
    };
    el.ontimeupdate = () => {
      setCurrentTime(el.currentTime || 0);
      if (Number.isFinite(el.duration) && el.duration > 0) {
        setDuration(el.duration);
      }
    };
    el.onwaiting = () => {
      setLoading(true);
    };
    el.oncanplay = () => {
      setLoading(false);
    };
    el.onplay = () => {
      setLoading(false);
      setPlaying(true);
    };
    el.onpause = () => {
      setPlaying(false);
    };
    el.onended = () => {
      setPlaying(false);
      setCurrentTime(0);
    };
    el.onerror = () => {
      setLoading(false);
      setPlaying(false);
      fallbackSpeech();
    };

    audioRef.current = el;
    return el;
  }, [verseRef, fallbackSpeech]);

  const handleToggle = async () => {
    if (playing) {
      if (audioRef.current && !usingSpeechFallback) {
        audioRef.current.pause();
      } else if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
      setPlaying(false);
      return;
    }

    const src = verseRef ? getAudioUrlForReference(verseRef) : null;
    if (src) {
      try {
        setLoading(true);
        const el = ensureAudioElement();
        if (!el) {
          fallbackSpeech();
          return;
        }
        await el.play();
        return;
      } catch {
        setLoading(false);
        fallbackSpeech();
        return;
      }
    }

    fallbackSpeech();
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const nextSec = Number(e.target.value);
    setCurrentTime(nextSec);
    if (audioRef.current && !usingSpeechFallback) {
      audioRef.current.currentTime = nextSec;
    }
  };

  const progressPct =
    duration > 0 ? Math.min(100, Math.max(0, (currentTime / duration) * 100)) : 0;

  return (
    <div
      className={`rounded-2xl border border-[#FDF6E8]/15 bg-[#FDF6E8]/10 ${
        compact ? "p-2.5" : "p-3.5"
      }`}
    >
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <button
            type="button"
            onClick={handleToggle}
            aria-label={playing ? "Pause recitation" : "Play recitation"}
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F0C878] text-[#3A1A0F] shadow-2xs transition-transform hover:scale-105 cursor-pointer"
          >
            {playing ? (
              <Pause className="h-3.5 w-3.5 fill-current" />
            ) : (
              <Play className="h-3.5 w-3.5 fill-current ml-0.5" />
            )}
          </button>

          <div className="min-w-0">
            <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-[#F6E3C0]">
              <Volume2 className="h-3 w-3 text-[#F0C878] shrink-0" />
              <span className="truncate">
                {loading
                  ? "Loading recitation…"
                  : usingSpeechFallback
                    ? "Voice recitation"
                    : `Sanskrit Recitation${verseRef ? ` · ${verseRef}` : ""}`}
              </span>
            </div>
            <div className="text-[11px] font-mono text-[#F6E3C0]/80">
              {formatClock(currentTime)}
              {duration > 0 ? ` / ${formatClock(duration)}` : ""}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-2.5 flex items-center gap-2">
        <div className="relative h-2 flex-1 overflow-hidden rounded-full bg-[#FDF6E8]/18">
          <div
            className="h-full rounded-full bg-[#F0C878] transition-[width] duration-150"
            style={{ width: `${progressPct}%` }}
          />
          {duration > 0 && (
            <input
              type="range"
              min={0}
              max={duration}
              step={0.1}
              value={currentTime}
              onChange={handleSeek}
              aria-label="Seek audio position"
              className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
            />
          )}
        </div>
      </div>
    </div>
  );
}
