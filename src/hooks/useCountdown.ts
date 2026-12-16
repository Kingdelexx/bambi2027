"use client";

import { useEffect, useState } from "react";
import { WEDDING_INFO } from "@/lib/constants/wedding";
import type { CountdownState } from "@/types/wedding";

const TARGET_TIMESTAMP = new Date(WEDDING_INFO.isoDateTimeLagos).getTime();

function computeCountdown(): CountdownState {
  const now = Date.now();
  const diff = TARGET_TIMESTAMP - now;

  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true };
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return { days, hours, minutes, seconds, isPast: false };
}

export function useCountdown(): CountdownState & { mounted: boolean } {
  const [mounted, setMounted] = useState(false);
  const [state, setState] = useState<CountdownState>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    isPast: false,
  });

  useEffect(() => {
    setMounted(true);
    setState(computeCountdown());

    const timer = window.setInterval(() => {
      setState(computeCountdown());
    }, 1000);

    return () => window.clearInterval(timer);
  }, []);

  return { ...state, mounted };
}
