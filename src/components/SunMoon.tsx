"use client";

import { AstroData } from "@/lib/types";

interface SunMoonProps {
  astro: AstroData;
  localtime: string;
}

function parseTimeToMinutes(t: string, refDate: Date) {
  // t like "06:12 AM"
  const match = t.match(/(\d+):(\d+)\s?(AM|PM)/i);
  if (!match) return null;
  let h = parseInt(match[1], 10);
  const m = parseInt(match[2], 10);
  const ampm = match[3].toUpperCase();
  if (ampm === "PM" && h !== 12) h += 12;
  if (ampm === "AM" && h === 12) h = 0;
  const d = new Date(refDate);
  d.setHours(h, m, 0, 0);
  return d;
}

export default function SunMoon({ astro, localtime }: SunMoonProps) {
  const now = new Date(localtime.replace(" ", "T"));
  const sunrise = parseTimeToMinutes(astro.sunrise, now);
  const sunset = parseTimeToMinutes(astro.sunset, now);

  let progress = 0;
  if (sunrise && sunset) {
    const total = sunset.getTime() - sunrise.getTime();
    const elapsed = now.getTime() - sunrise.getTime();
    progress = Math.min(1, Math.max(0, elapsed / total));
  }

  const isUp = sunrise && sunset && now >= sunrise && now <= sunset;

  // Arc path: half circle from (20,80) to (180,80), apex at (100,20)
  const angle = Math.PI * (1 - progress);
  const cx = 100 + 80 * Math.cos(angle);
  const cy = 80 - 60 * Math.sin(angle);

  return (
    <section className="panel rounded-[24px] px-6 py-6">
      <p className="eyebrow mb-5">Sun &amp; moon</p>
      <div className="grid gap-8 sm:grid-cols-[1.2fr_1fr]">
        <div>
          <svg viewBox="0 0 200 90" className="w-full">
            <path
              d="M 20 80 A 80 60 0 0 1 180 80"
              fill="none"
              stroke="var(--panel-border-strong)"
              strokeWidth="1"
              strokeDasharray="2 4"
            />
            {isUp && (
              <circle cx={cx} cy={cy} r="6" fill="var(--amber)" />
            )}
            <circle cx="20" cy="80" r="2" fill="var(--muted)" />
            <circle cx="180" cy="80" r="2" fill="var(--muted)" />
          </svg>
          <div className="mt-2 flex justify-between text-xs">
            <div>
              <p className="eyebrow">Sunrise</p>
              <p className="readout text-[var(--warm)]">{astro.sunrise}</p>
            </div>
            <div className="text-right">
              <p className="eyebrow">Sunset</p>
              <p className="readout text-[var(--warm)]">{astro.sunset}</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-center gap-3 border-t border-[var(--panel-border)] pt-4 sm:border-l sm:border-t-0 sm:pl-8 sm:pt-0">
          <div className="flex items-center justify-between">
            <span className="text-sm text-[var(--warm-dim)]">Moon phase</span>
            <span className="readout text-sm text-[var(--warm)]">{astro.moon_phase}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-[var(--warm-dim)]">Illumination</span>
            <span className="readout text-sm text-[var(--warm)]">{astro.moon_illumination}%</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-[var(--warm-dim)]">Moonrise</span>
            <span className="readout text-sm text-[var(--warm)]">{astro.moonrise}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-[var(--warm-dim)]">Moonset</span>
            <span className="readout text-sm text-[var(--warm)]">{astro.moonset}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
