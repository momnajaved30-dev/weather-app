"use client";

import { Units } from "@/lib/types";

interface UnitToggleProps {
  units: Units;
  onChange: (units: Units) => void;
}

export default function UnitToggle({ units, onChange }: UnitToggleProps) {
  return (
    <div
      className="panel flex items-center rounded-full p-1 text-sm"
      role="group"
      aria-label="Temperature units"
    >
      <button
        type="button"
        onClick={() => onChange("metric")}
        aria-pressed={units === "metric"}
        className={`rounded-full px-3 py-1.5 transition ${
          units === "metric"
            ? "bg-[var(--amber)] text-[var(--ink-deep)] font-medium"
            : "text-[var(--muted)] hover:text-[var(--warm)]"
        }`}
      >
        °C
      </button>
      <button
        type="button"
        onClick={() => onChange("imperial")}
        aria-pressed={units === "imperial"}
        className={`rounded-full px-3 py-1.5 transition ${
          units === "imperial"
            ? "bg-[var(--amber)] text-[var(--ink-deep)] font-medium"
            : "text-[var(--muted)] hover:text-[var(--warm)]"
        }`}
      >
        °F
      </button>
    </div>
  );
}
