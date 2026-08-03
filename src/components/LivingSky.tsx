"use client";

import { useMemo } from "react";
import { SkyCategory } from "@/lib/types";

interface LivingSkyProps {
  category: SkyCategory;
  isDay: boolean;
}

export default function LivingSky({ category, isDay }: LivingSkyProps) {
  // Deterministic pseudo-random positions so rain/snow don't reshuffle on re-render
  const rainDrops = useMemo(
    () =>
      Array.from({ length: 40 }, (_, i) => ({
        left: `${(i * 2.6) % 100}%`,
        delay: `${(i % 10) * 0.3}s`,
        duration: `${0.6 + (i % 5) * 0.12}s`,
      })),
    []
  );

  const snowFlakes = useMemo(
    () =>
      Array.from({ length: 34 }, (_, i) => ({
        left: `${(i * 3.1) % 100}%`,
        delay: `${(i % 12) * 0.6}s`,
        duration: `${6 + (i % 6)}s`,
      })),
    []
  );

  const fogBands = useMemo(
    () =>
      Array.from({ length: 4 }, (_, i) => ({
        top: `${15 + i * 22}%`,
        delay: `${i * 3}s`,
      })),
    []
  );

  return (
    <div className="sky" data-cat={category} data-day={isDay ? "1" : "0"} aria-hidden="true">
      <div className="sky-orb" />
      <div className="sky-cloud c1" />
      <div className="sky-cloud c2" />
      <div className="sky-cloud c3" />
      <div className="sky-rain">
        {rainDrops.map((d, i) => (
          <span
            key={i}
            style={{ left: d.left, animationDelay: d.delay, animationDuration: d.duration }}
          />
        ))}
      </div>
      <div className="sky-snow">
        {snowFlakes.map((s, i) => (
          <span
            key={i}
            style={{ left: s.left, animationDelay: s.delay, animationDuration: s.duration }}
          />
        ))}
      </div>
      <div className="sky-fog">
        {fogBands.map((f, i) => (
          <span key={i} style={{ top: f.top, animationDelay: f.delay }} />
        ))}
      </div>
      <div className="sky-flash" />
    </div>
  );
}
