"use client";

import { useEffect, useState } from "react";
import { CurrentWeather, LocationData, Units, classifyCondition } from "@/lib/types";
import WeatherIcon from "./WeatherIcon";

interface CurrentPanelProps {
  location: LocationData;
  current: CurrentWeather;
  units: Units;
}

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

function formatClock(d: Date) {
  let h = d.getHours();
  const m = d.getMinutes().toString().padStart(2, "0");
  const s = d.getSeconds().toString().padStart(2, "0");
  const ampm = h >= 12 ? "PM" : "AM";
  h = h % 12 || 12;
  return { time: `${h.toString().padStart(2, "0")}:${m}:${s}`, ampm };
}

export default function CurrentPanel({ location, current, units }: CurrentPanelProps) {
  const [now, setNow] = useState<Date>(() => new Date(location.localtime.replace(" ", "T")));

  useEffect(() => {
    const base = new Date(location.localtime.replace(" ", "T"));
    // eslint-disable-next-line react-hooks/set-state-in-effect -- resync the clock whenever a new location's localtime arrives
    setNow(base);
    const start = Date.now();
    const id = setInterval(() => {
      setNow(new Date(base.getTime() + (Date.now() - start)));
    }, 1000);
    return () => clearInterval(id);
  }, [location.localtime]);

  const category = classifyCondition(current.condition.text, current.condition.code);
  const isDay = current.is_day === 1;
  const temp = units === "metric" ? Math.round(current.temp_c) : Math.round(current.temp_f);
  const feels =
    units === "metric" ? Math.round(current.feelslike_c) : Math.round(current.feelslike_f);
  const unitLabel = units === "metric" ? "C" : "F";

  const clock = now ? formatClock(now) : null;
  const dateLabel = now
    ? `${WEEKDAYS[now.getDay()]}, ${MONTHS[now.getMonth()]} ${now.getDate()}`
    : "";

  return (
    <section className="panel relative overflow-hidden rounded-[28px] px-6 py-8 sm:px-10 sm:py-10">
      <div className="flex flex-col justify-between gap-8 sm:flex-row sm:items-start">
        <div>
          <p className="eyebrow mb-2">Current station reading</p>
          <h1 className="font-[family-name:var(--font-display)] text-2xl font-medium leading-tight sm:text-3xl">
            {location.name}
          </h1>
          <p className="mt-1 text-sm text-[var(--warm-dim)]">
            {[location.region, location.country].filter(Boolean).join(", ")}
          </p>
          {clock && (
            <p className="readout mt-4 text-sm text-[var(--muted)]">
              {dateLabel} · {clock.time} {clock.ampm} · {location.tz_id}
            </p>
          )}
        </div>

        <div className="flex items-center gap-4 sm:flex-col sm:items-end sm:text-right">
          <WeatherIcon
            category={category}
            isDay={isDay}
            size={56}
            className="text-[var(--amber)] sm:order-2"
          />
          <span className="eyebrow sm:order-1">{current.condition.text}</span>
        </div>
      </div>

      <div className="mt-8 flex flex-wrap items-end gap-x-6 gap-y-2 sm:mt-10">
        <span className="font-[family-name:var(--font-display)] text-[5.5rem] font-medium leading-none tracking-tight sm:text-[7.5rem]">
          {temp}
          <span className="align-top text-3xl sm:text-4xl">°{unitLabel}</span>
        </span>
        <span className="mb-2 text-base text-[var(--warm-dim)] sm:mb-4 sm:text-lg">
          Feels like {feels}°{unitLabel}
        </span>
      </div>
    </section>
  );
}
