"use client";

import { HourForecast, Units, classifyCondition } from "@/lib/types";
import WeatherIcon from "./WeatherIcon";

interface HourlyStripProps {
  hours: HourForecast[];
  units: Units;
}

export default function HourlyStrip({ hours, units }: HourlyStripProps) {
  const now = new Date();
  const upcoming = hours.filter((h) => new Date(h.time.replace(" ", "T")) >= now).slice(0, 24);
  const list = upcoming.length > 0 ? upcoming : hours.slice(0, 24);

  return (
    <section className="panel rounded-[24px] px-5 py-5 sm:px-6">
      <p className="eyebrow mb-4">Next 24 hours</p>
      <div className="flex gap-5 overflow-x-auto pb-1">
        {list.map((h, i) => {
          const d = new Date(h.time.replace(" ", "T"));
          const label =
            i === 0
              ? "Now"
              : d.toLocaleTimeString([], { hour: "numeric" }).replace(" ", "");
          const temp = units === "metric" ? Math.round(h.temp_c) : Math.round(h.temp_f);
          const category = classifyCondition(h.condition.text, h.condition.code);
          const precip = Math.max(h.chance_of_rain, h.chance_of_snow);

          return (
            <div
              key={h.time}
              className="flex min-w-[58px] flex-col items-center gap-2 text-center"
            >
              <span className="readout text-xs text-[var(--muted)]">{label}</span>
              <WeatherIcon
                category={category}
                isDay={h.is_day === 1}
                size={28}
                className="text-[var(--cyan)]"
              />
              <span className="readout text-[10px] text-[var(--muted)]">
                {precip > 0 ? `${precip}%` : ""}
              </span>
              <span className="text-sm font-medium text-[var(--warm)]">{temp}°</span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
