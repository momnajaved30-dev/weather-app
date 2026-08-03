import { SkyCategory } from "@/lib/types";

interface WeatherIconProps {
  category: SkyCategory;
  isDay: boolean;
  size?: number;
  className?: string;
}

export default function WeatherIcon({
  category,
  isDay,
  size = 48,
  className = "",
}: WeatherIconProps) {
  const stroke = "currentColor";
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 48 48",
    fill: "none",
    stroke,
    strokeWidth: 1.6,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    className,
  };

  if (category === "clear" && isDay) {
    return (
      <svg {...common}>
        <circle cx="24" cy="24" r="9" />
        {Array.from({ length: 8 }).map((_, i) => {
          const angle = (i * Math.PI) / 4;
          const x1 = 24 + Math.cos(angle) * 15;
          const y1 = 24 + Math.sin(angle) * 15;
          const x2 = 24 + Math.cos(angle) * 20;
          const y2 = 24 + Math.sin(angle) * 20;
          return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} />;
        })}
      </svg>
    );
  }

  if (category === "clear" && !isDay) {
    return (
      <svg {...common}>
        <path d="M30 8a16 16 0 1 0 10 26 12 12 0 0 1-10-26z" />
        <circle cx="34" cy="14" r="0.8" fill={stroke} />
        <circle cx="38" cy="20" r="0.6" fill={stroke} />
      </svg>
    );
  }

  if (category === "cloudy") {
    return (
      <svg {...common}>
        {isDay && (
          <>
            <circle cx="14" cy="16" r="6" opacity="0.6" />
            <line x1="14" y1="4" x2="14" y2="6" opacity="0.6" />
            <line x1="4" y1="16" x2="6" y2="16" opacity="0.6" />
            <line x1="6.5" y1="8.5" x2="8" y2="10" opacity="0.6" />
          </>
        )}
        <path d="M14 34a8 8 0 0 1 15.4-3 7 7 0 0 1-1.4 13.9H14a6.9 6.9 0 0 1 0-13.8z" />
      </svg>
    );
  }

  if (category === "overcast") {
    return (
      <svg {...common}>
        <path d="M10 30a8 8 0 0 1 15.6-2.6A7 7 0 0 1 24 41H10a6.5 6.5 0 0 1 0-13z" />
        <path d="M18 20a7 7 0 0 1 13.4-2.4A6 6 0 0 1 30 30" opacity="0.55" />
      </svg>
    );
  }

  if (category === "rain") {
    return (
      <svg {...common}>
        <path d="M12 26a8 8 0 0 1 15.4-3 7 7 0 0 1-1.4 13.9H12a6.9 6.9 0 0 1 0-10.9z" />
        <line x1="16" y1="40" x2="14" y2="45" />
        <line x1="23" y1="40" x2="21" y2="45" />
        <line x1="30" y1="40" x2="28" y2="45" />
      </svg>
    );
  }

  if (category === "thunder") {
    return (
      <svg {...common}>
        <path d="M12 24a8 8 0 0 1 15.4-3 7 7 0 0 1-1.4 13.9H12a6.9 6.9 0 0 1 0-10.9z" />
        <path d="M25 34l-5 8h5l-4 7" strokeWidth="1.8" />
      </svg>
    );
  }

  if (category === "snow") {
    return (
      <svg {...common}>
        <path d="M12 22a8 8 0 0 1 15.4-3 7 7 0 0 1-1.4 13.9H12a6.9 6.9 0 0 1 0-10.9z" />
        {[16, 24, 32].map((x) => (
          <g key={x}>
            <line x1={x} y1="37" x2={x} y2="45" />
            <line x1={x - 3} y1="39" x2={x + 3} y2="43" />
            <line x1={x + 3} y1="39" x2={x - 3} y2="43" />
          </g>
        ))}
      </svg>
    );
  }

  if (category === "fog") {
    return (
      <svg {...common}>
        <line x1="8" y1="18" x2="34" y2="18" />
        <line x1="14" y1="24" x2="40" y2="24" />
        <line x1="6" y1="30" x2="32" y2="30" />
        <line x1="12" y1="36" x2="38" y2="36" />
      </svg>
    );
  }

  return (
    <svg {...common}>
      <circle cx="24" cy="24" r="9" />
    </svg>
  );
}
