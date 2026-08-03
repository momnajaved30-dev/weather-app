# Station — a live weather instrument panel

A modern, responsive weather app built with Next.js. Search any city (or use your
current location) to see current conditions, a 24-hour forecast, a 3-day outlook,
air quality, sunrise/sunset, and moon phase — all pulled live from a free weather API.

The background is alive: its gradient, clouds, rain, snow, and lighting all change
to match the real reported condition and whether it's day or night at that location.

## Features

- Search with autocomplete, or one-tap geolocation
- Current conditions: temperature, feels-like, condition, live local clock
- 24-hour scrollable forecast
- 3-day outlook
- Full metrics grid: wind (speed, gusts, direction), humidity, UV index, pressure,
  visibility, cloud cover, precipitation, and US EPA air quality index
- Sunrise/sunset arc, moonrise/moonset, moon phase and illumination
- Severe weather alerts (where available)
- °C / °F toggle
- Fully responsive, keyboard-accessible, respects reduced-motion preferences

## 1. Get a free API key

This app uses [WeatherAPI.com](https://www.weatherapi.com), which has a generous
free tier that includes current weather, forecast, astronomy, air quality, and alerts
in a single request.

1. Go to https://www.weatherapi.com/signup.aspx and create a free account
2. Copy your API key from the dashboard

## 2. Run it locally

```bash
npm install
cp .env.local.example .env.local
```

Open `.env.local` and paste your key:

```
WEATHER_API_KEY=your_actual_key_here
```

Then start the dev server:

```bash
npm run dev
```

Visit http://localhost:3000 — your browser will ask for location permission; allow
it (or just search a city) to see live data.

> The API key is only ever used server-side, inside `src/app/api/weather/route.ts`.
> It's never sent to the browser, so it's safe to keep it out of version control
> (`.env.local` is already gitignored).

## 3. Deploy to Vercel

1. Push this project to a GitHub repo
2. Go to https://vercel.com/new and import the repo
3. Before deploying, open **Environment Variables** and add:
   - **Key:** `WEATHER_API_KEY`
   - **Value:** your WeatherAPI.com key
4. Click **Deploy**

That's it — Vercel will build and host it. Every future push to your main branch
redeploys automatically, and every pull request gets its own preview URL.

If you ever rotate your API key, update it under
**Project Settings → Environment Variables** on Vercel and redeploy.

## Project structure

```
src/
  app/
    page.tsx              # main page, ties everything together
    layout.tsx             # fonts + metadata
    globals.css             # design tokens + the "living sky" background system
    api/weather/route.ts    # server-side proxy to WeatherAPI.com (keeps key secret)
  components/
    LivingSky.tsx            # animated background matched to real conditions
    WeatherIcon.tsx           # custom hand-drawn weather icon set
    SearchBar.tsx              # autocomplete search + geolocation button
    CurrentPanel.tsx            # hero: temp, condition, live clock
    HourlyStrip.tsx               # 24-hour scroll strip
    MetricsGrid.tsx                 # wind / humidity / UV / pressure / AQI / etc.
    SunMoon.tsx                       # sunrise-sunset arc + moon data
    ForecastList.tsx                    # 3-day outlook
    AlertBanner.tsx                       # severe weather alerts
  lib/
    types.ts                                # shared types + condition classification
```

## Tech

Next.js (App Router) · TypeScript · Tailwind CSS v4 · self-hosted fonts
(Fraunces, Inter, IBM Plex Mono via `@fontsource`)
