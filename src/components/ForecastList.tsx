import { DayForecast, Units, classifyCondition } from "@/lib/types";
import WeatherIcon from "./WeatherIcon";

interface ForecastListProps {
  days: DayForecast[];
  units: Units;
}

const WEEKDAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

export default function ForecastList({ days, units }: ForecastListProps) {
  return (
    <section className="panel rounded-[24px] px-5 py-5 sm:px-6">
      <p className="eyebrow mb-4">3-day outlook</p>
      <div className="flex flex-col divide-y divide-[var(--panel-border)]">
        {days.map((d, i) => {
          const date = new Date(d.date + "T00:00:00");
          const label = i === 0 ? "Today" : WEEKDAYS[date.getDay()];
          const category = classifyCondition(d.day.condition.text, d.day.condition.code);
          const max = units === "metric" ? Math.round(d.day.maxtemp_c) : Math.round(d.day.maxtemp_f);
          const min = units === "metric" ? Math.round(d.day.mintemp_c) : Math.round(d.day.mintemp_f);
          const rain = Math.max(d.day.daily_chance_of_rain, d.day.daily_chance_of_snow);

          return (
            <div key={d.date} className="flex items-center justify-between gap-4 py-3.5 first:pt-0 last:pb-0">
              <span className="w-24 shrink-0 text-sm font-medium text-[var(--warm)]">{label}</span>
              <div className="flex flex-1 items-center gap-3">
                <WeatherIcon category={category} isDay size={22} className="text-[var(--cyan)] shrink-0" />
                <span className="hidden truncate text-sm text-[var(--warm-dim)] sm:inline">
                  {d.day.condition.text}
                </span>
              </div>
              <span className="readout w-12 shrink-0 text-right text-xs text-[var(--cyan)]">
                {rain > 0 ? `${rain}%` : ""}
              </span>
              <div className="flex w-24 shrink-0 justify-end gap-2 text-sm">
                <span className="text-[var(--warm)]">{max}°</span>
                <span className="text-[var(--muted)]">{min}°</span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
