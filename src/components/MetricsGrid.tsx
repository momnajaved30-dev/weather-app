import { CurrentWeather, Units } from "@/lib/types";

interface MetricsGridProps {
  current: CurrentWeather;
  units: Units;
}

function aqiLabel(index?: number) {
  switch (index) {
    case 1: return { text: "Good", color: "#7dd4a0" };
    case 2: return { text: "Moderate", color: "#e8c96f" };
    case 3: return { text: "Unhealthy (sensitive)", color: "#f2a65a" };
    case 4: return { text: "Unhealthy", color: "#e8896f" };
    case 5: return { text: "Very unhealthy", color: "#d9668c" };
    case 6: return { text: "Hazardous", color: "#b56bd9" };
    default: return { text: "Unavailable", color: "#7d88a3" };
  }
}

function uvLabel(uv: number) {
  if (uv < 3) return "Low";
  if (uv < 6) return "Moderate";
  if (uv < 8) return "High";
  if (uv < 11) return "Very high";
  return "Extreme";
}

function windCompass(deg: number) {
  const dirs = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];
  return dirs[Math.round(deg / 45) % 8];
}

export default function MetricsGrid({ current, units }: MetricsGridProps) {
  const wind = units === "metric" ? `${Math.round(current.wind_kph)} km/h` : `${Math.round(current.wind_mph)} mph`;
  const gust = units === "metric" ? `${Math.round(current.gust_kph)} km/h` : `${Math.round(current.gust_mph)} mph`;
  const pressure = units === "metric" ? `${Math.round(current.pressure_mb)} mb` : `${current.pressure_in.toFixed(2)} in`;
  const visibility = units === "metric" ? `${current.vis_km} km` : `${current.vis_miles} mi`;
  const precip = units === "metric" ? `${current.precip_mm} mm` : `${current.precip_in} in`;
  const aqi = aqiLabel(current.air_quality?.["us-epa-index"]);

  const metrics = [
    {
      label: "Wind",
      value: wind,
      sub: `${windCompass(current.wind_degree)} · gust ${gust}`,
    },
    { label: "Humidity", value: `${current.humidity}%`, sub: "relative humidity" },
    { label: "UV index", value: current.uv.toFixed(1), sub: uvLabel(current.uv) },
    { label: "Pressure", value: pressure, sub: "sea level" },
    { label: "Visibility", value: visibility, sub: "prevailing" },
    { label: "Cloud cover", value: `${current.cloud}%`, sub: "sky coverage" },
    { label: "Precipitation", value: precip, sub: "last hour" },
    {
      label: "Air quality",
      value: current.air_quality ? aqi.text : "—",
      sub: "US EPA index",
      accent: aqi.color,
    },
  ];

  return (
    <section className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {metrics.map((m) => (
        <div key={m.label} className="panel rounded-2xl px-4 py-4">
          <p className="eyebrow mb-2">{m.label}</p>
          <p
            className="font-[family-name:var(--font-display)] text-xl font-medium"
            style={m.accent ? { color: m.accent } : undefined}
          >
            {m.value}
          </p>
          <p className="mt-1 text-xs text-[var(--warm-dim)]">{m.sub}</p>
        </div>
      ))}
    </section>
  );
}
