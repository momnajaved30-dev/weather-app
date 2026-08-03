export interface Condition {
  text: string;
  code: number;
}

export interface CurrentWeather {
  temp_c: number;
  temp_f: number;
  feelslike_c: number;
  feelslike_f: number;
  condition: Condition;
  is_day: number;
  wind_kph: number;
  wind_mph: number;
  wind_dir: string;
  wind_degree: number;
  gust_kph: number;
  gust_mph: number;
  humidity: number;
  pressure_mb: number;
  pressure_in: number;
  precip_mm: number;
  precip_in: number;
  cloud: number;
  uv: number;
  vis_km: number;
  vis_miles: number;
  air_quality?: {
    "us-epa-index"?: number;
    pm2_5?: number;
    co?: number;
    o3?: number;
  };
}

export interface HourForecast {
  time: string;
  temp_c: number;
  temp_f: number;
  condition: Condition;
  chance_of_rain: number;
  chance_of_snow: number;
  is_day: number;
  wind_kph: number;
  wind_mph: number;
}

export interface AstroData {
  sunrise: string;
  sunset: string;
  moonrise: string;
  moonset: string;
  moon_phase: string;
  moon_illumination: string;
}

export interface DayForecast {
  date: string;
  day: {
    maxtemp_c: number;
    maxtemp_f: number;
    mintemp_c: number;
    mintemp_f: number;
    avgtemp_c: number;
    avgtemp_f: number;
    condition: Condition;
    daily_chance_of_rain: number;
    daily_chance_of_snow: number;
    uv: number;
  };
  astro: AstroData;
  hour: HourForecast[];
}

export interface WeatherAlert {
  headline: string;
  event: string;
  effective: string;
  expires: string;
  desc: string;
}

export interface LocationData {
  name: string;
  region: string;
  country: string;
  localtime: string;
  lat: number;
  lon: number;
  tz_id: string;
}

export interface WeatherResponse {
  location: LocationData;
  current: CurrentWeather;
  forecast: {
    forecastday: DayForecast[];
  };
  alerts?: {
    alert: WeatherAlert[];
  };
}

export interface SearchResult {
  id: number;
  name: string;
  region: string;
  country: string;
  lat: number;
  lon: number;
}

export type Units = "metric" | "imperial";

export type SkyCategory =
  | "clear"
  | "cloudy"
  | "overcast"
  | "rain"
  | "thunder"
  | "snow"
  | "fog";

export function classifyCondition(text: string, code: number): SkyCategory {
  const t = text.toLowerCase();
  if (t.includes("thunder")) return "thunder";
  if (t.includes("snow") || t.includes("sleet") || t.includes("blizzard") || t.includes("ice"))
    return "snow";
  if (t.includes("rain") || t.includes("drizzle") || t.includes("shower")) return "rain";
  if (t.includes("fog") || t.includes("mist") || t.includes("haze")) return "fog";
  if (t.includes("overcast")) return "overcast";
  if (t.includes("cloud") || t.includes("partly")) return "cloudy";
  if (code === 1000) return "clear";
  return "clear";
}
