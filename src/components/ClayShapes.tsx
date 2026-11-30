import type { SVGProps } from "react";

/**
 * Painter's palette & brush icon inspired by the 7 Art House brand card.
 */
export function ClayLogoMark(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 64 56"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      {...props}
    >
      {/* Warm blush-peach halo */}
      <circle cx="31" cy="29" r="24" fill="#F6D7C7" opacity="0.65" />

      {/* Palette outline */}
      <ellipse
        cx="30"
        cy="30"
        rx="20"
        ry="15.5"
        transform="rotate(-8 30 30)"
        fill="#FDF4EA"
        stroke="#1A1614"
        strokeWidth="2.4"
      />

      {/* Four paint blobs matching the 7 Art House card */}
      <circle cx="19" cy="34" r="3.4" fill="#98573B" />
      <circle cx="20" cy="24.5" r="3.3" fill="#E8A432" />
      <circle cx="28" cy="20" r="3.4" fill="#EB7124" />
      <circle cx="37.5" cy="21" r="3.4" fill="#EF4322" />

      {/* Thumbhole ring */}
      <circle
        cx="38.5"
        cy="34"
        r="3.6"
        fill="#FDF4EA"
        stroke="#1A1614"
        strokeWidth="2"
      />

      {/* Diagonal paintbrush */}
      <path
        d="M27 46L49 16"
        stroke="#1A1614"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <path
        d="M29 43L43 24"
        stroke="#FDF4EA"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      {/* Brush tip */}
      <path
        d="M48 17C50 13 53 10 56.5 8.5C56 12.5 54 16 50.5 18.5C49.5 19.2 47.4 18.2 48 17Z"
        fill="#1A1614"
      />
    </svg>
  );
}

/**
 * Full 7 Art House brand lockup closely matching the reference card.
 */
export function BrandLogo({
  variant = "dark",
  showTagline = true,
  className = "",
}: {
  variant?: "dark" | "light";
  showTagline?: boolean;
  className?: string;
}) {
  const inkColor = variant === "light" ? "#FDF4EA" : "#1A1614";
  const subColor = variant === "light" ? "rgba(253, 244, 234, 0.78)" : "#5C4E46";

  return (
    <div className={`inline-flex items-center gap-2.5 ${className}`}>
      <div className="relative flex items-end leading-none select-none">
        {/* Classic Serif "7" */}
        <span
          className="font-serif italic font-bold text-[2.65rem] sm:text-[3rem] leading-[0.82] tracking-tighter"
          style={{ color: inkColor }}
        >
          7
        </span>

        {/* Right column: Palette on top + "Art House" below */}
        <div className="flex flex-col items-start -ml-1">
          <ClayLogoMark className="w-11 h-9 -mb-1 ml-3" />
          <span
            className="font-serif font-semibold text-xl sm:text-[1.45rem] tracking-tight leading-none"
            style={{ color: inkColor }}
          >
            Art House
          </span>
          {showTagline && (
            <span
              className="mt-1 text-[9px] sm:text-[10px] font-sans font-semibold tracking-[0.22em] uppercase"
              style={{ color: subColor }}
            >
              Create &bull; Style &bull; Inspire
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

/**
 * Playful hand-drawn squiggle divider accent.
 */
export function ClaySquiggle({
  className = "",
  color = "#EB7124",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      viewBox="0 0 120 18"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M3 9C11 2 19 2 27 9C35 16 43 16 51 9C59 2 67 2 75 9C83 16 91 16 99 9C105 4 111 4 117 9"
        stroke={color}
        strokeWidth="4"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Handcrafted step illustrations for "How It Works".
 */
export function StepIllustration({ step }: { step: "01" | "02" | "03" }) {
  if (step === "01") {
    return (
      <svg
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-24 h-24 mx-auto"
        aria-hidden="true"
      >
        <rect
          x="22"
          y="46"
          width="76"
          height="50"
          rx="14"
          fill="#FFFBF6"
          stroke="#1A1614"
          strokeWidth="3"
        />
        <path
          d="M22 48L36 28H84L98 48"
          fill="#F6D7C7"
          stroke="#1A1614"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <circle cx="46" cy="70" r="9" fill="#EF4322" />
        <circle cx="62" cy="67" r="9" fill="#EB7124" />
        <circle cx="76" cy="72" r="8" fill="#E8A432" />
        <path
          d="M58 18L60 23M42 22L46 26M78 22L74 26"
          stroke="#98573B"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (step === "02") {
    return (
      <svg
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-24 h-24 mx-auto"
        aria-hidden="true"
      >
        <path
          d="M36 68C28 54 38 34 56 32C74 30 92 44 88 64C84 82 64 92 48 86C40 83 39 74 36 68Z"
          fill="#FFFBF6"
          stroke="#1A1614"
          strokeWidth="3"
        />
        <circle cx="52" cy="54" r="10" fill="#FDE5D4" stroke="#EB7124" strokeWidth="2.5" />
        <circle cx="70" cy="64" r="8" fill="#FBE2DA" stroke="#EF4322" strokeWidth="2.5" />
        <path
          d="M24 88L46 66"
          stroke="#1A1614"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <circle cx="22" cy="90" r="5" fill="#98573B" />
        <path
          d="M86 30C92 32 96 38 94 44"
          stroke="#3E6B48"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-24 h-24 mx-auto"
      aria-hidden="true"
    >
      <path
        d="M60 26L68 44L88 47L73 61L77 81L60 71L43 81L47 61L32 47L52 44L60 26Z"
        fill="#FDF0CE"
        stroke="#1A1614"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <circle cx="54" cy="54" r="2.5" fill="#1A1614" />
      <circle cx="66" cy="54" r="2.5" fill="#1A1614" />
      <path
        d="M55 61C57 64 63 64 65 61"
        stroke="#1A1614"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <circle cx="28" cy="36" r="5" fill="#FBE2DA" stroke="#EF4322" strokeWidth="2" />
      <circle cx="92" cy="76" r="6" fill="#E8F0E4" stroke="#3E6B48" strokeWidth="2" />
      <circle cx="92" cy="34" r="4" fill="#FDE5D4" stroke="#EB7124" strokeWidth="2" />
    </svg>
  );
}

/**
 * Delicate botanical leaf sprig inspired by the 7 Art House brand card.
 */
export function BotanicalSprig({
  className = "",
  stroke = "#1A1614",
}: {
  className?: string;
  stroke?: string;
}) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M12 108C46 106 78 90 104 20"
        stroke={stroke}
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M104 20C95 28 91 39 95 49C104 42 108 31 104 20Z"
        stroke={stroke}
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M92 47C80 42 68 46 62 56C74 58 85 55 92 47Z"
        stroke={stroke}
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M92 52C102 52 110 58 112 68C101 69 93 62 92 52Z"
        stroke={stroke}
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M78 72C66 68 55 73 50 84C62 86 73 81 78 72Z"
        stroke={stroke}
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M79 75C89 77 96 84 97 95C86 94 79 86 79 75Z"
        stroke={stroke}
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  );
}
