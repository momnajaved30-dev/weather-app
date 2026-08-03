import { NextRequest, NextResponse } from "next/server";

const BASE_URL = "https://api.weatherapi.com/v1";

export async function GET(req: NextRequest) {
  const apiKey = process.env.WEATHER_API_KEY;

  if (!apiKey) {
    return NextResponse.json(
      {
        error:
          "Missing WEATHER_API_KEY. Add it to .env.local (development) or your Vercel project's Environment Variables (production).",
      },
      { status: 500 }
    );
  }

  const { searchParams } = new URL(req.url);
  const mode = searchParams.get("mode"); // "forecast" | "search"
  const q = searchParams.get("q");

  if (!q) {
    return NextResponse.json({ error: "Missing query parameter 'q'." }, { status: 400 });
  }

  try {
    if (mode === "search") {
      const url = `${BASE_URL}/search.json?key=${apiKey}&q=${encodeURIComponent(q)}`;
      const res = await fetch(url, { cache: "no-store" });
      if (!res.ok) {
        return NextResponse.json({ error: "Search request failed." }, { status: res.status });
      }
      const data = await res.json();
      return NextResponse.json(data);
    }

    // Default: full forecast bundle (current + forecast + astro + air quality + alerts)
    const url = `${BASE_URL}/forecast.json?key=${apiKey}&q=${encodeURIComponent(
      q
    )}&days=3&aqi=yes&alerts=yes`;
    const res = await fetch(url, { cache: "no-store" });
    const data = await res.json();

    if (!res.ok) {
      return NextResponse.json(
        { error: data?.error?.message ?? "Weather request failed." },
        { status: res.status }
      );
    }

    return NextResponse.json(data);
  } catch {
    return NextResponse.json(
      { error: "Could not reach the weather service. Please try again." },
      { status: 502 }
    );
  }
}
