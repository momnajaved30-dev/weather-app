"use client";

import { useEffect, useRef, useState } from "react";
import { SearchResult } from "@/lib/types";

interface SearchBarProps {
  onSelectLocation: (query: string, label: string) => void;
  onUseGeolocation: () => void;
  locating: boolean;
}

export default function SearchBar({
  onSelectLocation,
  onUseGeolocation,
  locating,
}: SearchBarProps) {
  const [value, setValue] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    if (value.trim().length < 2) {
      return;
    }
    debounceRef.current = setTimeout(async () => {
      setLoading(true);
      try {
        const res = await fetch(`/api/weather?mode=search&q=${encodeURIComponent(value)}`);
        const data = await res.json();
        if (Array.isArray(data)) {
          setResults(data);
          setOpen(true);
        }
      } catch {
        setResults([]);
      } finally {
        setLoading(false);
      }
    }, 320);
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, [value]);

  function pick(r: SearchResult) {
    const label = [r.name, r.region, r.country].filter(Boolean).join(", ");
    onSelectLocation(`${r.lat},${r.lon}`, label);
    setValue(label);
    setOpen(false);
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (results.length > 0) {
      pick(results[0]);
    } else if (value.trim()) {
      onSelectLocation(value.trim(), value.trim());
      setOpen(false);
    }
  }

  return (
    <div ref={containerRef} className="relative w-full max-w-md">
      <form onSubmit={handleSubmit} className="flex items-center gap-2">
        <div className="panel flex flex-1 items-center gap-2 rounded-full px-4 py-2.5">
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            className="shrink-0 text-[var(--muted)]"
          >
            <circle cx="11" cy="11" r="7" />
            <line x1="21" y1="21" x2="16.2" y2="16.2" />
          </svg>
          <input
            value={value}
            onChange={(e) => {
              const next = e.target.value;
              setValue(next);
              if (next.trim().length < 2) setResults([]);
            }}
            onFocus={() => results.length > 0 && setOpen(true)}
            placeholder="Search a city or place…"
            className="w-full bg-transparent text-sm text-[var(--warm)] placeholder:text-[var(--muted)] outline-none"
            aria-label="Search for a location"
            autoComplete="off"
          />
        </div>
        <button
          type="button"
          onClick={onUseGeolocation}
          disabled={locating}
          aria-label="Use my current location"
          title="Use my current location"
          className="panel flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-[var(--warm)] transition hover:border-[var(--panel-border-strong)] disabled:opacity-50"
        >
          {locating ? (
            <span className="readout text-[10px]">···</span>
          ) : (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <circle cx="12" cy="12" r="2.4" />
              <path d="M12 3v3M12 18v3M3 12h3M18 12h3" />
              <circle cx="12" cy="12" r="8" />
            </svg>
          )}
        </button>
      </form>

      {open && (results.length > 0 || loading) && (
        <ul className="panel absolute z-20 mt-2 w-full overflow-hidden rounded-2xl py-1 text-sm">
          {loading && (
            <li className="px-4 py-2 text-[var(--muted)] readout text-xs">searching…</li>
          )}
          {results.map((r) => (
            <li key={r.id}>
              <button
                type="button"
                onClick={() => pick(r)}
                className="flex w-full items-center justify-between gap-3 px-4 py-2.5 text-left transition hover:bg-white/5"
              >
                <span className="text-[var(--warm)]">{r.name}</span>
                <span className="eyebrow text-[10px]">
                  {[r.region, r.country].filter(Boolean).join(", ")}
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
