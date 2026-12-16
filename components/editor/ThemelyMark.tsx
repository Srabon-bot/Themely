/**
 * Themely brand mark — Panel T (ADR-021): a T whose crossbar is
 * two editor panels with the preview as its stem. Monochrome
 * `currentColor`; the caller sets the tile background and color.
 * Masters: assets/logo-final/.
 */
export function ThemelyMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 256 256"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <rect x="28" y="54" width="76" height="34" rx="9" fill="currentColor" />
      <rect x="152" y="54" width="76" height="34" rx="9" fill="currentColor" />
      <rect x="110" y="54" width="36" height="150" rx="9" fill="currentColor" />
    </svg>
  );
}
