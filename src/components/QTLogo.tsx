import type { ThemeMode } from "../hooks/useTheme";

interface QTLogoProps {
  theme?: ThemeMode;
}

export default function QTLogo({ theme = "dark" }: QTLogoProps) {
  const isLight = theme === "light";

  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="qt-logo-svg"
    >
      {/* Nền vuông bo góc */}
      <rect
        x="12"
        y="12"
        width="76"
        height="76"
        rx={isLight ? "16" : "14"}
        fill={isLight ? "rgba(29, 78, 216, 0.07)" : "rgba(0, 255, 170, 0.08)"}
        stroke={isLight ? "rgba(30, 58, 138, 0.2)" : "rgba(0, 255, 170, 0.25)"}
        strokeWidth={isLight ? "2" : "1.5"}
      />

      {/* Chữ Q */}
      <circle
        cx="42"
        cy="46"
        r="14"
        stroke={isLight ? "#0f2547" : "white"}
        strokeWidth={isLight ? "5.5" : "5"}
      />
      <path
        d="M 48 56 L 62 70"
        stroke={isLight ? "#1d4ed8" : "#00ffaa"}
        strokeWidth="6"
        strokeLinecap={isLight ? "round" : "square"}
      />

      {/* Chữ T */}
      <path
        d="M 54 32 L 80 32"
        stroke={isLight ? "#0f2547" : "white"}
        strokeWidth={isLight ? "5.5" : "5"}
        strokeLinecap={isLight ? "round" : "square"}
      />
      <path
        d="M 67 32 L 67 66"
        stroke={isLight ? "#0f2547" : "white"}
        strokeWidth={isLight ? "5.5" : "5"}
        strokeLinecap={isLight ? "round" : "square"}
      />
    </svg>
  );
}
