import { Reveal } from "@/components/reveal";
import { cn } from "@/lib/cn";
import { GIFT } from "@/lib/gift";

/**
 * Gift box on the package pages (see lib/gift.ts). Same card, border and type
 * as the "Szybka odpowiedź" panel — nothing new visually.
 */
export function GiftPanel({ className }: { className?: string }) {
  return (
    <Reveal>
      <div
        className={cn(
          "rounded-2xl border border-gold/30 bg-wine/30 p-7 sm:p-9",
          className,
        )}
      >
        <span className="font-sans text-[10px] uppercase tracking-[0.3em] text-champagne/80">
          Prezent
        </span>
        <h2 className="mt-4 font-display text-2xl font-semibold text-cream sm:text-3xl">
          <span className="gold-metallic">{GIFT.title}</span>
        </h2>
        <p className="mt-4 max-w-3xl font-sans text-base leading-relaxed text-cream/70">
          {GIFT.lead}
        </p>
        <ul className="mt-5 space-y-2.5">
          {GIFT.items.map((item) => (
            <li key={item} className="flex items-start gap-2.5">
              <svg
                viewBox="0 0 16 16"
                className="mt-0.5 h-4 w-4 shrink-0 text-gold"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden
              >
                <path d="M3 8.5 6.5 12 13 4.5" />
              </svg>
              <span className="font-sans text-sm leading-snug text-cream/80">
                {item}
              </span>
            </li>
          ))}
        </ul>
        <p className="mt-5 font-sans text-[11px] leading-relaxed text-cream/35">
          {GIFT.note}
        </p>
      </div>
    </Reveal>
  );
}
