"use client";

import { useState } from "react";
import { WeatherAlert } from "@/lib/types";

interface AlertBannerProps {
  alerts: WeatherAlert[];
}

export default function AlertBanner({ alerts }: AlertBannerProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  if (alerts.length === 0) return null;

  return (
    <section className="flex flex-col gap-3">
      {alerts.map((a, i) => (
        <div
          key={i}
          className="rounded-2xl border border-[var(--rose)]/40 bg-[var(--rose)]/10 px-5 py-4"
        >
          <button
            type="button"
            onClick={() => setOpenIndex(openIndex === i ? null : i)}
            className="flex w-full items-center justify-between gap-3 text-left"
            aria-expanded={openIndex === i}
          >
            <span className="flex items-center gap-2">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--rose)" strokeWidth="1.8" className="shrink-0">
                <path d="M12 3l10 18H2L12 3z" />
                <line x1="12" y1="10" x2="12" y2="14" />
                <circle cx="12" cy="17" r="0.8" fill="var(--rose)" stroke="none" />
              </svg>
              <span className="text-sm font-medium text-[var(--warm)]">
                {a.event || a.headline}
              </span>
            </span>
            <span className="eyebrow text-[var(--rose)]">
              {openIndex === i ? "hide" : "details"}
            </span>
          </button>
          {openIndex === i && (
            <p className="mt-3 text-sm leading-relaxed text-[var(--warm-dim)]">{a.desc}</p>
          )}
        </div>
      ))}
    </section>
  );
}
