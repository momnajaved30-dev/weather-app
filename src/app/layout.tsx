import type { Metadata } from "next";
// Temporarily disabled @fontsource/fraunces imports due to build
// issue with missing font files on this platform. Re-enable if needed.
// import "@fontsource/fraunces/400.css";
// import "@fontsource/fraunces/500.css";
// import "@fontsource/fraunces/600.css";
// import "@fontsource/fraunces/400-italic.css";
// import "@fontsource/fraunces/500-italic.css";
// Temporarily disabled other @fontsource imports due to missing files.
// import "@fontsource/inter/400.css";
// import "@fontsource/inter/500.css";
// import "@fontsource/inter/600.css";
// import "@fontsource/ibm-plex-mono/400.css";
// import "@fontsource/ibm-plex-mono/500.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Station — Live Weather",
  description:
    "A live weather instrument panel: current conditions, hourly and 3-day forecast, air quality, sun & moon, all in one readable view.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
