/**
 * Vestia brand mark — Woven V (ADR-021): one thread, one break
 * where the right arm passes under. Deliberate monoline variant:
 * strokes in `currentColor` scale with the viewBox, so the caller
 * colors it via CSS (the store header uses `--store-primary`,
 * which tracks every preset). Masters: assets/logo-final/.
 */
export function VestiaMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 256 256"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <g
        fill="none"
        stroke="currentColor"
        strokeWidth="28"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M40 54 L128 206" />
        <path d="M216 54 L187 104" />
        <path d="M160 150 L128 206" />
      </g>
    </svg>
  );
}
