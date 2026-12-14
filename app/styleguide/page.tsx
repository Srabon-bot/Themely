import type { CSSProperties } from "react";
import {
  AlertCircle,
  Monitor,
  PackageOpen,
  Plus,
  Save,
  Smartphone,
  Tablet,
  Trash2,
} from "lucide-react";

/*
 * Throwaway Phase 3 review page — removed before shipping.
 * Sole place where preset hex literals may appear inline
 * (mirrors docs/07-design-system.md); feature components use tokens.
 */

const palette = [
  { name: "app", hex: "#FAFAF9", role: "App background" },
  { name: "surface", hex: "#FFFFFF", role: "Cards, inputs, panel" },
  { name: "canvas", hex: "#F2F2F0", role: "Preview canvas well" },
  { name: "ink", hex: "#141414", role: "Primary text" },
  { name: "ink-secondary", hex: "#5E5E5E", role: "Secondary text" },
  { name: "accent", hex: "#0E7C66", role: "One accent / primary action" },
  { name: "accent-soft", hex: "#E4F0EB", role: "Active fills, badges" },
  { name: "input-border", hex: "#8F8875", role: "Input boundaries 3.53:1" },
  { name: "danger", hex: "#B3261E", role: "Destructive, errors" },
  { name: "warning-bg", hex: "#FFF6DB", role: "Unsaved badge" },
  { name: "success", hex: "#146C43", role: "Saved status" },
] as const;

const presets = [
  {
    name: "Editorial (default)",
    primary: "#1E4D3B",
    secondary: "#C08A3E",
    fontId: "editorial-serif",
  },
  {
    name: "Minimal",
    primary: "#111827",
    secondary: "#E5E7EB",
    fontId: "minimal-sans",
  },
  {
    name: "Bold",
    primary: "#C2410C",
    secondary: "#FBE3C5",
    fontId: "modern-geometric",
  },
  {
    name: "Soft pastel",
    primary: "#6D5CA8",
    secondary: "#F6E7EF",
    fontId: "soft-rounded",
  },
] as const;

const storeSamples = [
  {
    fontId: "editorial-serif",
    heading: "Woven stories, dyed by hand — Playfair Display",
    body: "Inter carries the body copy for the editorial pairing.",
    headingFamily: "var(--font-playfair), Georgia, serif",
    bodyFamily: "var(--font-inter), sans-serif",
  },
  {
    fontId: "minimal-sans",
    heading: "Quiet goods for slow mornings — Manrope",
    body: "Inter keeps the minimal pairing calm and legible.",
    headingFamily: "var(--font-manrope), sans-serif",
    bodyFamily: "var(--font-inter), sans-serif",
  },
  {
    fontId: "modern-geometric",
    heading: "Bold colour, honest cloth — Poppins",
    body: "Inter under Poppins keeps product copy businesslike.",
    headingFamily: "var(--font-poppins), sans-serif",
    bodyFamily: "var(--font-inter), sans-serif",
  },
  {
    fontId: "soft-rounded",
    heading: "Gentle layers for soft days — Quicksand",
    body: "DM Sans rounds the soft pairing out.",
    headingFamily: "var(--font-quicksand), sans-serif",
    bodyFamily: "var(--font-dm-sans), sans-serif",
  },
] as const;

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-card border border-border bg-surface p-5 shadow-panel">
      <h2 className="font-display text-[15px] leading-[1.35] font-medium tracking-[-0.02em] text-ink">
        {title}
      </h2>
      <div className="mt-4">{children}</div>
    </section>
  );
}

export default function StyleGuidePage() {
  return (
    <main className="min-h-screen bg-app px-4 py-10 text-ink sm:px-8">
      <div className="mx-auto max-w-5xl space-y-6">
        <header>
          <h1 className="font-display text-[20px] leading-[1.25] font-medium tracking-[-0.025em]">
            Themely style guide
          </h1>
          <p className="mt-2 max-w-prose text-sm leading-[1.5] text-ink-secondary">
            Throwaway Phase 3 review page for tokens, type, and component
            states (docs/07-design-system.md). Removed before shipping.
            Tab through the controls to check focus rings; every control
            below is a live, keyboard-reachable sample.
          </p>
        </header>

        <Section title="Editor palette">
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {palette.map((c) => (
              <li key={c.name} className="overflow-hidden rounded-control border border-border">
                <div
                  className="h-12 border-b border-border"
                  style={{ backgroundColor: `var(--color-${c.name})` }}
                />
                <div className="p-2.5">
                  <p className="text-[13px] font-medium">--color-{c.name}</p>
                  <p className="font-mono text-xs text-ink-secondary">{c.hex}</p>
                  <p className="mt-0.5 text-xs text-ink-muted">{c.role}</p>
                </div>
              </li>
            ))}
          </ul>
        </Section>

        <Section title="Type scale — editor">
          <div className="space-y-3">
            <p className="font-display text-[20px] leading-[1.25] font-medium tracking-[-0.025em]">
              Display · Geist 20/500 — Settings that shape the shop
            </p>
            <p className="font-display text-[15px] leading-[1.35] font-medium tracking-[-0.02em]">
              Title · Geist 15/500 — Featured products
            </p>
            <p className="text-sm leading-[1.5]">
              Body · DM Sans 14/400 — Dyed, woven, and dried in small
              batches by our partner artisans in Narayanganj.
            </p>
            <p className="text-[13px] leading-[1.45] text-ink-secondary">
              Body sm · DM Sans 13/400 — Help text sits at this size.
            </p>
            <p className="text-xs leading-[1.4] text-ink-muted">
              Caption · DM Sans 12/400 — Quiet metadata only.
            </p>
            <p className="font-mono text-[12.5px] leading-[1.4] tabular-nums">
              Mono · Geist Mono — #0E7C66 · ৳1,450
            </p>
          </div>
        </Section>

        <Section title="Type — store pairings">
          <div className="space-y-5">
            {storeSamples.map((s) => (
              <div key={s.fontId} className="border-b border-border pb-4 last:border-0 last:pb-0">
                <p className="font-mono text-xs text-ink-muted">{s.fontId}</p>
                <p
                  className="mt-1 text-[22px] leading-[1.2] font-semibold"
                  style={{ fontFamily: s.headingFamily }}
                >
                  {s.heading}
                </p>
                <p
                  className="mt-1 text-[15px] leading-[1.55]"
                  style={{ fontFamily: s.bodyFamily }}
                >
                  {s.body}
                </p>
              </div>
            ))}
          </div>
        </Section>

        <Section title="Store presets">
          <ul className="grid gap-3 sm:grid-cols-2">
            {presets.map((p) => (
              <li key={p.name} className="flex items-center gap-3 rounded-control border border-border p-3">
                <span className="flex -space-x-1.5">
                  <span
                    className="h-8 w-8 rounded-full border border-border"
                    style={{ backgroundColor: p.primary }}
                  />
                  <span
                    className="h-8 w-8 rounded-full border border-border"
                    style={{ backgroundColor: p.secondary }}
                  />
                </span>
                <span>
                  <span className="block text-[13px] font-medium">{p.name}</span>
                  <span className="block font-mono text-xs text-ink-secondary">
                    {p.primary} · {p.secondary} · {p.fontId}
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </Section>

        <Section title="Radius and shadow">
          <div className="flex flex-wrap items-end gap-4">
            <div className="rounded-control border border-border bg-surface-subtle px-4 py-6 text-[13px]">
              rounded-control 8px
            </div>
            <div className="rounded-card border border-border bg-surface px-4 py-6 text-[13px] shadow-panel">
              rounded-card 12px + shadow-panel
            </div>
            <div className="rounded-card border border-border bg-surface px-4 py-6 text-[13px] shadow-popover">
              shadow-popover sample
            </div>
          </div>
        </Section>

        <Section title="Buttons">
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              className="inline-flex h-9 items-center gap-2 rounded-control bg-accent px-3.5 text-sm font-medium text-white transition-transform duration-150 hover:bg-accent-hover active:scale-[0.97] active:bg-accent-active disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Save aria-hidden="true" className="h-4 w-4" /> Save changes
            </button>
            <button
              type="button"
              className="inline-flex h-9 items-center rounded-control border border-border-strong bg-surface px-3.5 text-sm font-medium text-ink transition-transform duration-150 hover:bg-surface-subtle active:scale-[0.97]"
            >
              Discard
            </button>
            <button
              type="button"
              className="inline-flex h-9 items-center rounded-control px-3.5 text-sm font-medium text-ink transition-colors duration-150 hover:bg-surface-subtle"
            >
              Ghost button
            </button>
            <button
              type="button"
              className="inline-flex h-9 items-center gap-1.5 rounded-control border border-border-strong bg-surface px-3 text-sm text-ink hover:bg-surface-subtle"
            >
              <Plus aria-hidden="true" className="h-4 w-4" /> Add item
            </button>
            <button
              type="button"
              disabled
              className="inline-flex h-9 cursor-not-allowed items-center rounded-control bg-accent px-3.5 text-sm font-medium text-white opacity-50"
            >
              Disabled primary
            </button>
            <button
              type="button"
              aria-label="Remove navigation item Home"
              className="inline-flex h-9 w-9 items-center justify-center rounded-control text-ink-secondary transition-colors hover:bg-surface-subtle hover:text-danger"
            >
              <Trash2 aria-hidden="true" className="h-4 w-4" />
            </button>
          </div>
          <div className="mt-4 flex flex-wrap gap-2" aria-label="Status samples">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-warning-bg px-2.5 py-1 text-xs font-medium text-warning-text">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-warning-text" />
              Unsaved changes
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-success-bg px-2.5 py-1 text-xs font-medium text-success-strong">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-success" />
              All changes saved
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-soft px-2.5 py-1 text-xs font-medium text-accent-strong">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
              Accent badge
            </span>
          </div>
        </Section>

        <Section title="Inputs, toggle, color">
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="sg-text" className="text-[13px] font-medium">
                Store name
              </label>
              <input
                id="sg-text"
                type="text"
                defaultValue="Aranya Handloom"
                className="mt-1.5 h-9 w-full rounded-control border border-input-border bg-surface px-2.5 text-base text-ink placeholder:text-ink-muted hover:border-input-border-hover focus:border-accent focus:shadow-input-focus sm:text-sm"
              />
              <p className="mt-1 text-xs text-ink-secondary">
                Shown in the header and footer.
              </p>
            </div>
            <div>
              <label htmlFor="sg-select" className="text-[13px] font-medium">
                Font pairing
              </label>
              <select
                id="sg-select"
                defaultValue="editorial-serif"
                className="mt-1.5 h-9 w-full rounded-control border border-input-border bg-surface px-2.5 text-base text-ink hover:border-input-border-hover focus:border-accent focus:shadow-input-focus sm:text-sm"
              >
                <option value="editorial-serif">Editorial serif</option>
                <option value="minimal-sans">Minimal sans</option>
                <option value="modern-geometric">Modern geometric</option>
                <option value="soft-rounded">Soft rounded</option>
              </select>
            </div>
            <div>
              <label htmlFor="sg-color" className="text-[13px] font-medium">
                Primary color
              </label>
              <div className="mt-1.5 flex gap-2">
                <input
                  id="sg-color"
                  type="color"
                  defaultValue="#0E7C66"
                  aria-label="Primary color, current value #0E7C66"
                  className="h-9 w-12 shrink-0 cursor-pointer rounded-control border border-input-border bg-surface p-0.5"
                />
                <input
                  type="text"
                  defaultValue="#0E7C66"
                  aria-label="Primary color hex value"
                  className="h-9 w-full rounded-control border border-input-border bg-surface px-2.5 font-mono text-sm text-ink hover:border-input-border-hover focus:border-accent focus:shadow-input-focus"
                />
              </div>
              <p className="mt-1 text-xs text-ink-secondary">
                Native picker + hex field; invalid hex keeps the preview
                unchanged and shows a field error.
              </p>
            </div>
            <div className="space-y-3">
              <label className="flex min-h-10 cursor-pointer items-center justify-between gap-3 rounded-control px-1">
                <span className="text-[13px] font-medium">Show announcement bar</span>
                <input type="checkbox" defaultChecked className="peer sr-only" />
                <span
                  aria-hidden="true"
                  className="relative h-6 w-10 shrink-0 rounded-full border border-input-border bg-surface transition-colors peer-checked:border-accent peer-checked:bg-accent peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent after:absolute after:top-1/2 after:left-[3px] after:h-[18px] after:w-[18px] after:-translate-y-1/2 after:rounded-full after:bg-white after:shadow after:transition-transform peer-checked:after:translate-x-4 motion-reduce:after:transition-none"
                />
              </label>
              <div
                className="flex items-center gap-2 text-sm text-danger-strong"
                role="status"
              >
                <AlertCircle aria-hidden="true" className="h-4 w-4 shrink-0" />
                <span>Enter a valid hex color, for example #1E4D3B.</span>
              </div>
            </div>
          </div>
        </Section>

        <Section title="Device segmented control">
          <div
            className="inline-flex rounded-full bg-surface-subtle p-1"
            role="group"
            aria-label="Preview device (sample)"
          >
            <button
              type="button"
              aria-pressed="true"
              className="inline-flex h-8 items-center gap-1.5 rounded-full bg-surface px-3 text-[13px] font-medium text-ink shadow-panel"
            >
              <Monitor aria-hidden="true" className="h-4 w-4" /> Desktop
            </button>
            <button
              type="button"
              aria-pressed="false"
              className="inline-flex h-8 items-center gap-1.5 rounded-full px-3 text-[13px] font-medium text-ink-secondary hover:text-ink"
            >
              <Tablet aria-hidden="true" className="h-4 w-4" /> Tablet
            </button>
            <button
              type="button"
              aria-pressed="false"
              className="inline-flex h-8 items-center gap-1.5 rounded-full px-3 text-[13px] font-medium text-ink-secondary hover:text-ink"
            >
              <Smartphone aria-hidden="true" className="h-4 w-4" /> Mobile
            </button>
          </div>
        </Section>

        <Section title="Empty and error states">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-card border border-dashed border-input-border p-6 text-center">
              <PackageOpen aria-hidden="true" className="mx-auto h-6 w-6 text-ink-muted" />
              <p className="mt-2 text-sm font-medium">No products selected</p>
              <p className="mt-1 text-[13px] text-ink-secondary">
                Pick products to show them in this section.
              </p>
              <button
                type="button"
                className="mt-3 inline-flex h-9 items-center rounded-control border border-border-strong bg-surface px-3.5 text-sm font-medium hover:bg-surface-subtle"
              >
                Choose products
              </button>
            </div>
            <div
              className="flex items-start gap-2.5 rounded-card border border-danger-border bg-danger-bg p-4"
              role="status"
            >
              <AlertCircle aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-danger" />
              <div>
                <p className="text-sm font-medium text-danger-strong">
                  That image could not be loaded
                </p>
                <p className="mt-0.5 text-[13px] text-danger-strong">
                  Check the URL and try again. The preview keeps the
                  fallback colour meanwhile.
                </p>
              </div>
            </div>
          </div>
        </Section>

        <Section title="Sample store card (Editorial preset)">
          <article
            className="overflow-hidden rounded-card border border-border bg-white text-[#141414]"
            style={
              {
                "--store-primary": "#1E4D3B",
                "--store-secondary": "#C08A3E",
                backgroundColor: "#FFFBF4",
              } as CSSProperties
            }
          >
            <p
              className="px-4 py-2 text-center text-[13px]"
              style={{
                backgroundColor: "var(--store-secondary)",
                color: "#141414",
                fontFamily: "var(--font-inter), sans-serif",
              }}
            >
              Free delivery over ৳2,000 · Handloom festival week
            </p>
            <div className="flex items-center justify-between px-5 py-4">
              <p
                className="text-lg font-semibold"
                style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
              >
                Aranya Handloom
              </p>
              <span
                className="rounded-full px-4 py-2 text-sm font-semibold text-white"
                style={{
                  backgroundColor: "var(--store-primary)",
                  fontFamily: "var(--font-inter), sans-serif",
                }}
              >
                Shop the weave
              </span>
            </div>
            <div className="border-t border-border px-5 py-4">
              <p
                className="text-[15px] font-medium"
                style={{ fontFamily: "var(--font-inter), sans-serif" }}
              >
                Jamdani three-piece, indigo
              </p>
              <p
                className="text-[15px] font-semibold tabular-nums"
                style={{
                  color: "var(--store-primary)",
                  fontFamily: "var(--font-inter), sans-serif",
                }}
              >
                ৳3,450 <span className="font-normal text-ink-muted line-through">৳4,200</span>
              </p>
              <p
                className="mt-1 text-sm text-ink-secondary"
                style={{ fontFamily: "var(--font-inter), sans-serif" }}
              >
                Handloom cotton with woven motifs. Preview-only sample —
                storefront sections arrive in Phase 4.
              </p>
            </div>
          </article>
        </Section>

        <p className="pb-4 text-center text-xs text-ink-muted">
          Phase 3 style guide · tokens in app/globals.css · spec in
          docs/07-design-system.md · removed before shipping
        </p>
      </div>
    </main>
  );
}
