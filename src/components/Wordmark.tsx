export default function Wordmark({
  className,
  variant = "dark",
}: {
  className?: string;
  variant?: "dark" | "light";
}) {
  const ink = variant === "dark" ? "var(--color-primary)" : "var(--color-background)";
  // The true accent (#C17A56) is ~2.7:1 against sand and ~4.2:1 against
  // charcoal, both below AA text contrast, so the small caption/glyph text
  // uses a variant-specific adjusted shade instead.
  const caption = variant === "dark" ? "var(--color-accent-ink)" : "var(--color-accent-bright)";
  return (
    <span className={`inline-flex items-center gap-2.5 ${className ?? ""}`}>
      <svg
        viewBox="0 0 52 56"
        className="h-9 w-auto"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M8 50V24A18 18 0 0 1 44 24V50"
          stroke={ink}
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <text
          x="26"
          y="44"
          textAnchor="middle"
          fontFamily="var(--font-heading), Georgia, serif"
          fontSize="15"
          fill={caption}
        >
          L&amp;E
        </text>
      </svg>
      <span
        className="font-[family-name:var(--font-heading)] text-lg font-semibold tracking-tight leading-none"
        style={{ color: ink }}
      >
        Prime
        <span className="block text-[0.6rem] font-normal tracking-[0.28em] uppercase mt-0.5" style={{ color: caption }}>
          Properties
        </span>
      </span>
    </span>
  );
}
