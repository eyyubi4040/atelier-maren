import { motion } from "framer-motion";

interface BrandMarkProps {
  variant?: "dark" | "light";
  className?: string;
}

/**
 * Atelier Maren Architectural Monogram Mark
 * Pure vector geometry — razor-sharp at every scale from 16px favicon to print.
 */
export function BrandMark({ variant = "dark", className = "h-10 w-10" }: BrandMarkProps) {
  const isDarkSurface = variant === "light";

  const tileFill = isDarkSurface ? "#24201D" : "#1C1917";
  const tileStroke = isDarkSurface ? "rgba(200, 157, 124, 0.35)" : "rgba(28, 25, 23, 0.08)";
  const insetStroke = isDarkSurface ? "rgba(200, 157, 124, 0.30)" : "rgba(200, 157, 124, 0.36)";
  const monogramFill = "#F6F4F0";
  const accentFill = "#C89D7C";

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Sculpted architectural monolith container */}
      <rect
        x="1.5"
        y="1.5"
        width="61"
        height="61"
        rx="14"
        fill={tileFill}
        stroke={tileStroke}
        strokeWidth="1"
      />
      {/* Inset brushed-clay architectural inlay frame */}
      <rect
        x="6.5"
        y="6.5"
        width="51"
        height="51"
        rx="10"
        stroke={insetStroke}
        strokeWidth="0.9"
      />

      {/* Bespoke high-contrast editorial M monogram */}
      <g fill={monogramFill}>
        {/* Left vertical hairline pillar */}
        <rect x="17.4" y="16.5" width="1.8" height="27.8" />
        {/* Left top serif */}
        <path d="M14.4 16.5H21.6V17.7H14.4V16.5Z" />
        {/* Left bottom serif */}
        <path d="M14.4 43.3H22.2V44.5H14.4V43.3Z" />

        {/* Unified precision V-diagonals (thick descending, hairline ascending) */}
        <path d="M17.4 16.5H21.4L32.0 39.8L42.8 16.5H44.4L32.3 44.5H31.3L17.4 16.5Z" />

        {/* Right vertical bold architectural pillar */}
        <rect x="42.8" y="16.5" width="3.8" height="27.8" />
        {/* Right top serif */}
        <path d="M40.8 16.5H49.6V17.7H40.8V16.5Z" />
        {/* Right bottom serif */}
        <path d="M39.8 43.3H49.6V44.5H39.8V43.3Z" />
      </g>

      {/* Signature warm-clay architectural plinth bar */}
      <rect x="24.5" y="49.5" width="15" height="1.6" rx="0.8" fill={accentFill} />
    </svg>
  );
}

interface BrandLogoProps {
  /** "dark" renders dark ink for light backgrounds (Navbar); "light" renders light ink for dark backgrounds (Footer). */
  variant?: "dark" | "light";
  size?: "sm" | "md" | "lg";
  showTagline?: boolean;
  className?: string;
}

const SIZE_CONFIG = {
  sm: {
    mark: "h-8 w-8 sm:h-9 sm:w-9",
    gap: "gap-2 sm:gap-2.5",
    wordmark: "text-[16px] sm:text-[22px] tracking-[0.06em] sm:tracking-[0.1em]",
    tagline: "text-[7px] sm:text-[9px] tracking-[0.14em] sm:tracking-[0.22em] mt-0.5",
  },
  md: {
    mark: "h-8 w-8 sm:h-10 sm:w-10 lg:h-11 lg:w-11",
    gap: "gap-2 sm:gap-2.5 lg:gap-3",
    wordmark: "text-[16.5px] sm:text-[21px] lg:text-[25px] tracking-[0.06em] sm:tracking-[0.09em] lg:tracking-[0.1em]",
    tagline: "text-[7.2px] sm:text-[8.5px] lg:text-[9.5px] tracking-[0.14em] sm:tracking-[0.2em] lg:tracking-[0.22em] mt-0.5",
  },
  lg: {
    mark: "h-11 w-11 sm:h-[52px] sm:w-[52px]",
    gap: "gap-3 sm:gap-3.5",
    wordmark: "text-[23px] sm:text-[30px] tracking-[0.08em] sm:tracking-[0.1em]",
    tagline: "text-[8.5px] sm:text-[10.5px] tracking-[0.18em] sm:tracking-[0.23em] mt-1",
  },
} as const;

export function BrandLogo({
  variant = "dark",
  size = "md",
  showTagline = true,
  className = "",
}: BrandLogoProps) {
  const cfg = SIZE_CONFIG[size];
  const isLightInk = variant === "light";

  return (
    <span className={`inline-flex items-center shrink-0 ${cfg.gap} select-none ${className}`}>
      <motion.span
        whileHover={{ scale: 1.03, y: -1 }}
        transition={{ type: "spring", stiffness: 320, damping: 24 }}
        className="shrink-0 inline-flex drop-shadow-[0_2px_6px_rgba(28,25,23,0.14)]"
      >
        <BrandMark variant={variant} className={cfg.mark} />
      </motion.span>

      <span className="flex flex-col leading-none">
        <span
          className={`font-editorial font-semibold uppercase leading-none whitespace-nowrap transition-colors ${cfg.wordmark} ${
            isLightInk ? "text-[#F6F4F0]" : "text-[#1C1917]"
          }`}
        >
          ATELIER MAREN
        </span>
        {showTagline && (
          <span
            className={`font-sans font-semibold uppercase leading-none whitespace-nowrap ${cfg.tagline} ${
              isLightInk ? "text-[#C89D7C]" : "text-[#9A6B4C]"
            }`}
          >
            MİMARİ MOBİLYA <span className="mx-0.5 opacity-80">•</span> İSTANBUL
          </span>
        )}
      </span>
    </span>
  );
}
