/**
 * CREWS brand logotype — inline SVG, no external asset dependency.
 * The wordmark uses Cormorant Garamond style letterforms with a
 * gold underline accent mark.
 */
export function Logo({ className = "h-9" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 240 60"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="CREWS — Get Identified"
      className={className}
      style={{ width: "auto" }}
    >
      {/* Wordmark */}
      <text
        x="0"
        y="44"
        fontFamily="'Cormorant Garamond', 'Georgia', serif"
        fontSize="48"
        fontWeight="300"
        letterSpacing="6"
        fill="currentColor"
      >
        CREWS
      </text>
      {/* Gold accent rule beneath the wordmark */}
      <rect x="0" y="52" width="220" height="1.5" fill="oklch(0.78 0.13 80)" />
    </svg>
  );
}