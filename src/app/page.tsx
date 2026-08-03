"use client";

import { useCallback, useEffect, useState } from "react";
import { Units, WeatherResponse, classifyCondition } from "@/lib/types";
import LivingSky from "@/components/LivingSky";
import SearchBar from "@/components/SearchBar";
import UnitToggle from "@/components/UnitToggle";
import CurrentPanel from "@/components/CurrentPanel";
import HourlyStrip from "@/components/HourlyStrip";
import MetricsGrid from "@/components/MetricsGrid";
import SunMoon from "@/components/SunMoon";
import ForecastList from "@/components/ForecastList";
import AlertBanner from "@/components/AlertBanner";

export default function Home() {
  const [units, setUnits] = useState<Units>("metric");
  const [data, setData] = useState<WeatherResponse | null>(null);
  const [label, setLabel] = useState<string>("");
  const [loading, setLoading] = useState(true);
  const [locating, setLocating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchWeather = useCallback(async (query: string, displayLabel?: string) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/weather?q=${encodeURIComponent(query)}`);
      const json = await res.json();
      if (!res.ok) {
        setError(json.error ?? "Something went wrong fetching the forecast.");
        setLoading(false);
        return;
      }
      setData(json);
      setLabel(displayLabel ?? "");
    } catch {
      setError("Could not reach the weather service. Please try again.");
    } finally {
      setLoading(false);
    }
  }, []);

  const useGeolocation = useCallback(() => {
    if (!navigator.geolocation) {
      fetchWeather("auto:ip");
      return;
    }
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLocating(false);
        fetchWeather(`${pos.coords.latitude},${pos.coords.longitude}`);
      },
      () => {
        setLocating(false);
        fetchWeather("auto:ip");
      },
      { timeout: 8000 }
    );
  }, [fetchWeather]);

  useEffect(() => {
    // On first load, try precise geolocation, falling back to IP-based lookup.
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => fetchWeather(`${pos.coords.latitude},${pos.coords.longitude}`),
        () => fetchWeather("auto:ip"),
        { timeout: 6000 }
      );
    } else {
      queueMicrotask(() => fetchWeather("auto:ip"));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const category = data
    ? classifyCondition(data.current.condition.text, data.current.condition.code)
    : "clear";
  const isDay = data ? data.current.is_day === 1 : true;

  return (
    <div className="min-h-screen pb-16">
      <LivingSky category={category} isDay={isDay} />

      <main className="mx-auto flex max-w-3xl flex-col gap-5 px-4 pt-8 sm:px-6 sm:pt-12">
        <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="eyebrow">Station</p>
            <h2 className="font-[family-name:var(--font-display)] text-lg italic text-[var(--warm-dim)]">
              a quiet instrument for reading the sky
            </h2>
          </div>
          <UnitToggle units={units} onChange={setUnits} />
        </header>

        <SearchBar
          onSelectLocation={(q, l) => fetchWeather(q, l)}
          onUseGeolocation={useGeolocation}
          locating={locating}
        />

        {error && (
          <div className="panel rounded-2xl border border-[var(--rose)]/40 px-5 py-4 text-sm text-[var(--warm-dim)]">
            {error}
          </div>
        )}

        {loading && !data && (
          <div className="panel flex flex-col items-center gap-3 rounded-[28px] px-6 py-16 text-center">
            <span className="readout text-xs text-[var(--muted)]">calibrating instruments…</span>
          </div>
        )}

        {data && (
          <>
            {data.alerts && data.alerts.alert.length > 0 && (
              <AlertBanner alerts={data.alerts.alert} />
            )}

            <CurrentPanel
              location={data.location}
              current={data.current}
              units={units}
            />

            <HourlyStrip hours={data.forecast.forecastday[0]?.hour ?? []} units={units} />

            <MetricsGrid current={data.current} units={units} />

            <SunMoon
              astro={data.forecast.forecastday[0]?.astro}
              localtime={data.location.localtime}
            />

            <ForecastList days={data.forecast.forecastday} units={units} />

            {label && (
              <p className="eyebrow text-center opacity-60">showing results for {label}</p>
            )}
          </>
        )}

        <footer className="mt-6 text-center">
          <p className="eyebrow opacity-50">Data from WeatherAPI.com · updates on each search</p>
        </footer>
      </main>
    </div>
  );
}
