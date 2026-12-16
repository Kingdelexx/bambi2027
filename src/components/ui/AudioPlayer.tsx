"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { Music, Pause, Play, Volume2, VolumeX } from "lucide-react";
import { WEDDING_INFO } from "@/lib/constants/wedding";
import { WeddingMelodySynth } from "@/lib/audio/weddingSynth";

export function AudioPlayer() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const synthRef = useRef<WeddingMelodySynth | null>(null);
  const useSynthRef = useRef(false);
  const userPausedRef = useRef(false);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  const startPlayback = useCallback(async () => {
    if (userPausedRef.current) return;

    if (useSynthRef.current) {
      const synth = synthRef.current;
      if (!synth) return;
      synth.start();
      setIsPlaying(true);
      return;
    }

    const audio = audioRef.current;
    if (!audio) {
      useSynthRef.current = true;
      synthRef.current?.start();
      setIsPlaying(true);
      return;
    }

    try {
      await audio.play();
      setIsPlaying(true);
    } catch {
      // Fallback to Web Audio synth; if AudioContext is still suspended,
      // the first-gesture listener below will resume it immediately.
      useSynthRef.current = true;
      const synth = synthRef.current;
      if (synth) {
        synth.start();
        setIsPlaying(true);
      }
    }
  }, []);

  useEffect(() => {
    const audio = new Audio(WEDDING_INFO.audio.src);
    audio.loop = true;
    audio.preload = "auto";

    const synth = new WeddingMelodySynth();
    synthRef.current = synth;

    const handleError = () => {
      useSynthRef.current = true;
      if (!userPausedRef.current) {
        synth.start();
        setIsPlaying(true);
      }
    };

    const handleEnded = () => setIsPlaying(false);

    audio.addEventListener("error", handleError);
    audio.addEventListener("ended", handleEnded);
    audioRef.current = audio;

    // Attempt immediate autoplay on mount
    void startPlayback();

    // If browser autoplay policy suspends audio until first gesture,
    // resume automatically on the guest's first tap, click, scroll, or keypress.
    const handleFirstGesture = () => {
      if (!userPausedRef.current) {
        void startPlayback();
      }
    };

    const events: (keyof WindowEventMap)[] = [
      "pointerdown",
      "touchstart",
      "keydown",
      "wheel",
    ];
    events.forEach((evt) =>
      window.addEventListener(evt, handleFirstGesture, {
        once: true,
        passive: true,
      })
    );

    return () => {
      events.forEach((evt) =>
        window.removeEventListener(evt, handleFirstGesture)
      );
      audio.pause();
      audio.removeEventListener("error", handleError);
      audio.removeEventListener("ended", handleEnded);
      audioRef.current = null;
      synth.dispose();
      synthRef.current = null;
    };
  }, [startPlayback]);

  const togglePlay = async () => {
    if (isPlaying) {
      userPausedRef.current = true;
      audioRef.current?.pause();
      synthRef.current?.stop();
      setIsPlaying(false);
    } else {
      userPausedRef.current = false;
      await startPlayback();
    }
  };

  const toggleMute = () => {
    const nextMuted = !isMuted;
    if (audioRef.current) {
      audioRef.current.muted = nextMuted;
    }
    synthRef.current?.setMuted(nextMuted);
    setIsMuted(nextMuted);
  };

  return (
    <div
      className="fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-full border border-[#D9A441]/45 bg-[#FFFDF7]/92 px-3.5 py-2 shadow-lg backdrop-blur-md"
      role="region"
      aria-label="Wedding soundtrack player"
    >
      <button
        type="button"
        onClick={togglePlay}
        className="flex items-center gap-2 text-xs font-medium tracking-wide text-[#3D2525] transition-colors hover:text-[#781A3A]"
        aria-label={isPlaying ? "Pause wedding music" : "Play wedding music"}
      >
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#781A3A] text-[#FFFDF7]">
          {isPlaying ? (
            <Pause className="h-3.5 w-3.5" />
          ) : (
            <Play className="h-3.5 w-3.5 translate-x-0.5" />
          )}
        </span>
        <span className="font-serif-title italic text-sm">
          {isPlaying ? "Playing" : "Soundtrack"}
        </span>
        <Music
          className={`h-3.5 w-3.5 text-[#D9A441] ${
            isPlaying ? "animate-pulse" : ""
          }`}
        />
      </button>

      {isPlaying && (
        <button
          type="button"
          onClick={toggleMute}
          className="ml-1 rounded-full p-1 text-[#3D2525]/70 transition-colors hover:text-[#781A3A]"
          aria-label={isMuted ? "Unmute wedding music" : "Mute wedding music"}
        >
          {isMuted ? (
            <VolumeX className="h-3.5 w-3.5" />
          ) : (
            <Volume2 className="h-3.5 w-3.5" />
          )}
        </button>
      )}
    </div>
  );
}
