import { Reveal } from "@/components/reveal";
import { PackageBookingButton } from "@/components/package-booking-button";
import type { BookingSummary } from "@/components/booking-modal";
import { cn } from "@/lib/cn";
import { Check } from "./service-detail";

/**
 * Building blocks for the landing pages that don't fit the single-package
 * template (Ochrona nowego auta, Bon podarunkowy). Same cards, borders and
 * type as the package pages — nothing new visually.
 */

/** Panel with a small label, heading and content — the "Szybka odpowiedź" box. */
export function Panel({
  label,
  title,
  children,
  className,
}: {
  label: string;
  title?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Reveal>
      <div
        className={cn(
          "rounded-2xl border border-cream/10 bg-wine/30 p-7 sm:p-9",
          className,
        )}
      >
        <span className="font-sans text-[10px] uppercase tracking-[0.3em] text-champagne/80">
          {label}
        </span>
        {title && (
          <h2 className="mt-4 font-display text-2xl font-semibold text-cream sm:text-3xl">
            {title}
          </h2>
        )}
        {children}
      </div>
    </Reveal>
  );
}

/** Gold-tick list used inside cards. */
export function CheckList({
  items,
  className,
}: {
  items: string[];
  className?: string;
}) {
  return (
    <ul className={cn("space-y-2.5", className)}>
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2.5">
          <Check />
          <span className="font-sans text-sm leading-snug text-cream/80">
            {item}
          </span>
        </li>
      ))}
    </ul>
  );
}

/** Numbered steps — a timeline on desktop, stacked rows on phones. */
export function Steps({
  steps,
}: {
  steps: { n: string; title: string; text: string }[];
}) {
  return (
    <ol
      className={cn(
        "mt-8 grid grid-cols-1 gap-x-8",
        steps.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3",
      )}
    >
      {steps.map((s, i) => (
        <Reveal as="li" key={s.n} delay={0.05 + i * 0.06}>
          <div className="group flex h-full gap-6 border-b border-cream/10 py-5 lg:flex-col lg:gap-4 lg:border-b-0 lg:border-t lg:border-cream/15 lg:py-0 lg:pt-6">
            <span className="font-display text-2xl font-semibold text-cream/25 transition-colors duration-300 group-hover:text-champagne lg:text-4xl">
              {s.n}
            </span>
            <div>
              <h3 className="font-sans text-sm uppercase tracking-[0.22em] text-cream">
                {s.title}
              </h3>
              <p className="mt-2 font-sans text-sm leading-relaxed text-cream/60">
                {s.text}
              </p>
            </div>
          </div>
        </Reveal>
      ))}
    </ol>
  );
}

/** Price variant card — same look as a package card, without the photo. */
export function VariantCard({
  n,
  name,
  tagline,
  price,
  duration,
  includes,
  summary,
  deliveryEnabled,
  fallbackUrl,
}: {
  n: string;
  name: string;
  tagline: string;
  price: string;
  duration: string;
  includes: string[];
  summary: BookingSummary;
  deliveryEnabled: boolean;
  fallbackUrl: string;
}) {
  return (
    <div className="flex h-full flex-col rounded-2xl border border-cream/12 bg-wine/40 p-7 transition-colors duration-500 ease-lux hover:border-champagne/40 sm:p-8">
      <div className="flex items-center justify-between">
        <span className="font-sans text-[11px] tracking-[0.3em] text-champagne">
          {n}
        </span>
        <span className="font-sans text-[10px] uppercase tracking-[0.18em] text-cream/40">
          Czas: {duration}
        </span>
      </div>
      <h3 className="mt-5 font-display text-2xl font-semibold uppercase tracking-[0.12em] text-cream">
        {name}
      </h3>
      <p className="mt-2 font-sans text-sm leading-relaxed text-cream/55">
        {tagline}
      </p>
      <span className="mt-6 font-display text-3xl font-bold text-cream">
        {price}
      </span>
      <ul className="mt-6 flex-1 space-y-2.5 border-t border-cream/10 pt-6">
        {includes.map((item) => (
          <li key={item} className="flex items-start gap-2.5">
            <Check />
            <span className="font-sans text-[13px] leading-snug text-cream/80">
              {item}
            </span>
          </li>
        ))}
      </ul>
      <div className="relative z-10 mt-7 flex">
        <PackageBookingButton
          summary={summary}
          deliveryEnabled={deliveryEnabled}
          fallbackUrl={fallbackUrl}
        />
      </div>
    </div>
  );
}

/** Small meta tile row under the page header (Cena od / Czas / …). */
export function MetaTiles({ items }: { items: { label: string; value: string }[] }) {
  return (
    <div className="mt-12 grid grid-cols-2 gap-4 lg:mt-16 lg:grid-cols-4">
      {items.map((m, i) => (
        <Reveal key={m.label} delay={0.05 + i * 0.05}>
          <div className="h-full rounded-2xl border border-cream/10 bg-wine/40 p-5 sm:p-6">
            <span className="font-sans text-[10px] uppercase tracking-[0.24em] text-cream/45">
              {m.label}
            </span>
            <p className="mt-3 font-display text-lg font-semibold text-gold sm:text-xl">
              {m.value}
            </p>
          </div>
        </Reveal>
      ))}
    </div>
  );
}
