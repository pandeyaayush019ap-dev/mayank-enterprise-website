import { useId } from "react";

interface MayankLogoProps {
  variant?: "light" | "dark";
  showTagline?: boolean;
  compact?: boolean;
  className?: string;
}

/**
 * Reusable vector brand mark modeled faithfully on the supplied Mayank
 * Enterprise poster emblem (cogwheel + serif 'M' badge + wordmark).
 */
export function MayankLogo({
  variant = "light",
  showTagline = false,
  compact = false,
  className = "",
}: MayankLogoProps) {
  const gradId = useId();
  const rimId = useId();
  const isDarkSurface = variant === "dark";

  return (
    <span className={`inline-flex items-center gap-3 select-none ${className}`}>
      <svg
        viewBox="-40 -40 80 82"
        className={compact ? "h-9 w-9 shrink-0" : "h-11 w-11 shrink-0"}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#8A55A5" />
            <stop offset="55%" stopColor="#6B287F" />
            <stop offset="100%" stopColor="#42115D" />
          </linearGradient>
          <linearGradient id={rimId} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#E9E1F5" />
            <stop offset="100%" stopColor="#8A55A5" />
          </linearGradient>
        </defs>
        <path
          fill={`url(#${gradId})`}
          stroke={`url(#${rimId})`}
          strokeWidth="1.2"
          d="M-6,-36 L6,-36 L8,-28.5 A29,29 0 0,1 16.5,-24.9 L22.6,-29.7 L31.1,-21.2 L26.3,-15.1 A29,29 0 0,1 29.9,-6.6 L37.4,-4.6 L37.4,7.4 L29.9,9.4 A29,29 0 0,1 26.3,17.9 L31.1,24 L22.6,32.5 L16.5,27.7 A29,29 0 0,1 8,31.3 L6,38.8 L-6,38.8 L-8,31.3 A29,29 0 0,1 -16.5,27.7 L-22.6,32.5 L-31.1,24 L-26.3,17.9 A29,29 0 0,1 -29.9,9.4 L-37.4,7.4 L-37.4,-4.6 L-29.9,-6.6 A29,29 0 0,1 -26.3,-15.1 L-31.1,-21.2 L-22.6,-29.7 L-16.5,-24.9 A29,29 0 0,1 -8,-28.5 Z"
        />
        <circle
          cx="0"
          cy="1.4"
          r="21.5"
          fill={isDarkSurface ? "#11112D" : "#F7F5FA"}
          stroke={isDarkSurface ? "#8A55A5" : "#42115D"}
          strokeWidth="2"
        />
        <text
          x="0"
          y="10.5"
          textAnchor="middle"
          fontFamily="Georgia, 'Times New Roman', serif"
          fontWeight="700"
          fontSize="27"
          fill={isDarkSurface ? "#FFFFFF" : "#11112D"}
        >
          M
        </text>
      </svg>

      <span className="flex flex-col leading-none">
        <span
          className={`font-heading text-lg font-extrabold tracking-[0.12em] sm:text-xl ${
            isDarkSurface ? "text-white" : "text-[#11112D]"
          }`}
        >
          MAYANK
        </span>
        <span className="mt-0.5 flex items-center gap-1.5">
          <span
            className={`h-px w-3.5 ${
              isDarkSurface ? "bg-[#8A55A5]" : "bg-[#6B287F]"
            }`}
            aria-hidden="true"
          />
          <span
            className={`font-heading text-[10px] font-bold tracking-[0.26em] ${
              isDarkSurface ? "text-[#D7C4E6]" : "text-[#42115D]"
            }`}
          >
            ENTERPRISE
          </span>
          <span
            className={`h-px w-3.5 ${
              isDarkSurface ? "bg-[#8A55A5]" : "bg-[#6B287F]"
            }`}
            aria-hidden="true"
          />
        </span>
        {showTagline ? (
          <span
            className={`mt-1 text-[9px] font-semibold tracking-[0.12em] ${
              isDarkSurface ? "text-slate-300" : "text-[#4A4A68]"
            }`}
          >
            POWERING BUSINESSES WITH INNOVATION
          </span>
        ) : null}
      </span>
    </span>
  );
}
