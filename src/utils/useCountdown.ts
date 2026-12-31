import { useEffect, useState } from 'react';

export interface CountdownParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPast: boolean;
}

function computeCountdown(targetTimeMs: number): CountdownParts {
  const diff = targetTimeMs - Date.now();
  if (Number.isNaN(targetTimeMs) || diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true };
  }
  const days = Math.floor(diff / 86_400_000);
  const hours = Math.floor((diff % 86_400_000) / 3_600_000);
  const minutes = Math.floor((diff % 3_600_000) / 60_000);
  const seconds = Math.floor((diff % 60_000) / 1_000);
  return { days, hours, minutes, seconds, isPast: false };
}

export function useCountdown(isoDate: string): CountdownParts {
  const targetTimeMs = Date.parse(isoDate);
  const [countdown, setCountdown] = useState<CountdownParts>(() =>
    computeCountdown(targetTimeMs),
  );

  useEffect(() => {
    setCountdown(computeCountdown(targetTimeMs));
    const timer = window.setInterval(() => {
      setCountdown(computeCountdown(targetTimeMs));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [targetTimeMs]);

  return countdown;
}
