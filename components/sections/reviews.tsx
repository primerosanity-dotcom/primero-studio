import { SectionLabel } from "@/components/ui/section-label";
import { Heading } from "@/components/ui/heading";
import { ArrowButton } from "@/components/ui/arrow-button";
import { Reveal } from "@/components/reveal";
import { getReviews } from "@/lib/content";
import { GOOGLE_REVIEWS_URL } from "@/lib/reviews";

export function GoogleG({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden>
      <path
        fill="#4285F4"
        d="M46.5 24.5c0-1.6-.1-3.2-.4-4.7H24v9h12.7c-.5 2.9-2.2 5.4-4.7 7.1v5.9h7.6c4.4-4.1 7-10.1 7-17.3z"
      />
      <path
        fill="#34A853"
        d="M24 47c6.3 0 11.6-2.1 15.5-5.7l-7.6-5.9c-2.1 1.4-4.8 2.3-7.9 2.3-6.1 0-11.2-4.1-13.1-9.6H3.1v6.1C7 42.4 15 47 24 47z"
      />
      <path
        fill="#FBBC05"
        d="M10.9 28.1c-.5-1.4-.8-3-.8-4.6s.3-3.2.8-4.6v-6.1H3.1A22.9 22.9 0 0 0 1 23.5c0 3.7.9 7.2 2.1 10.3l7.8-5.7z"
      />
      <path
        fill="#EA4335"
        d="M24 9.9c3.4 0 6.5 1.2 8.9 3.5l6.7-6.7C35.6 3 30.3 1 24 1 15 1 7 5.6 3.1 13.2l7.8 6.1C12.8 13.9 17.9 9.9 24 9.9z"
      />
    </svg>
  );
}

const Stars = ({ small, rating }: { small?: boolean; rating: string }) => (
  <span
    className={small ? "text-sm tracking-[0.15em]" : "text-base tracking-[0.2em]"}
    aria-label={`${rating} na 5`}
  >
    ★★★★★
  </span>
);

export async function Reviews({
  index = "06",
  headingAs = "h2",
  limit = 6,
}: {
  index?: string;
  /** "h1" when this section is the page's subject, not a teaser. */
  headingAs?: "h1" | "h2";
  /** How many reviews to show; the rest are one click away on Google Maps. */
  limit?: number;
}) {
  const {
    reviews: ALL_REVIEWS,
    rating: RATING,
    count: REVIEW_COUNT,
  } = await getReviews();
  // Straight to the "Opinie" tab of the Google Maps profile.
  const GOOGLE_URL = GOOGLE_REVIEWS_URL;
  const REVIEWS = ALL_REVIEWS.slice(0, limit);

  return (
    <section
      id="opinie"
      data-section-theme="light"
      className="relative overflow-hidden bg-cream text-ink"
    >
      <div className="mx-auto max-w-[1500px] px-6 pb-16 pt-28 lg:px-12 lg:pb-24 lg:pt-40">
        <div className="max-w-4xl">
          <Reveal>
            <SectionLabel index={index} tone="ink">
              Opinie
            </SectionLabel>
          </Reveal>

          <Reveal delay={0.05}>
            <Heading
              as={headingAs}
              variant="strong"
              className="mt-8 text-[clamp(2rem,4.6vw,4rem)] text-ink"
            >
              Opinie, które budują zaufanie.
            </Heading>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="mt-8 max-w-xl font-sans text-base leading-relaxed text-ink/65">
              {REVIEWS.length > 0
                ? "Nie musisz wierzyć nam na słowo — przeczytaj, co piszą o nas klienci w Google."
                : "Nie musisz wierzyć nam na słowo — wszystkie opinie o nas przeczytasz bezpośrednio w Google."}
            </p>
          </Reveal>
        </div>

        {/* Google summary */}
        <div className="mt-14 lg:mt-16">
          <Reveal>
            <div className="flex flex-col gap-6 border-b border-ink/12 pb-8 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-4">
                <GoogleG className="h-9 w-9" />
                <div>
                  {RATING ? (
                    <div className="flex items-center gap-3">
                      <span className="font-display text-2xl font-semibold text-ink">
                        {RATING}
                      </span>
                      <span className="text-gold">
                        <Stars rating={RATING} />
                      </span>
                    </div>
                  ) : null}
                  <span className="font-sans text-xs uppercase tracking-[0.2em] text-ink/50">
                    {REVIEW_COUNT
                      ? `Opinie Google · ${REVIEW_COUNT} opinii`
                      : "Opinie Google"}
                  </span>
                </div>
              </div>
              <a
                href={GOOGLE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3 self-start font-sans text-[0.68rem] font-medium uppercase tracking-[0.26em] text-champagne transition-colors duration-300 hover:text-ink sm:self-auto"
              >
                Zobacz wszystkie opinie
                <svg
                  width="22"
                  height="10"
                  viewBox="0 0 22 10"
                  fill="none"
                  aria-hidden
                  className="transition-transform duration-500 ease-lux group-hover:translate-x-1"
                >
                  <path
                    d="M0 5h20M15.5 1l4.5 4-4.5 4"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
            </div>
          </Reveal>

          <div
            className={
              REVIEWS.length > 0
                ? "mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6"
                : "hidden"
            }
          >
            {REVIEWS.map((r, i) => (
              <Reveal key={r.name} delay={0.05 + i * 0.08}>
                <a
                  href={GOOGLE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Opinia: ${r.name} — przeczytaj w Google Maps`}
                  className="block h-full"
                >
                <figure className="flex h-full flex-col rounded-2xl border border-ink/10 bg-cream-soft/60 p-6 transition-colors duration-500 ease-lux hover:border-champagne/60">
                  <div className="flex items-center gap-3">
                    <span
                      className={`grid h-10 w-10 place-items-center rounded-full font-display text-sm font-semibold ${r.tone}`}
                    >
                      {r.name.charAt(0)}
                    </span>
                    <div className="min-w-0">
                      <figcaption className="truncate font-sans text-sm font-medium text-ink">
                        {r.name}
                      </figcaption>
                      <span className="font-sans text-[11px] text-ink/45">
                        {r.date}
                      </span>
                    </div>
                    <GoogleG className="ml-auto h-4 w-4 shrink-0" />
                  </div>
                  {RATING ? (
                    <span className="mt-4 text-gold">
                      <Stars small rating={RATING} />
                    </span>
                  ) : null}
                  <blockquote className="mt-3 line-clamp-[8] font-sans text-sm leading-relaxed text-ink/70">
                    {r.text}
                  </blockquote>
                </figure>
                </a>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal delay={0.1}>
          <ArrowButton
            href="/kontakt"
            tone="light"
            className="mt-12 w-full justify-between lg:mt-16"
          >
            Umów wizytę
          </ArrowButton>
        </Reveal>
      </div>
    </section>
  );
}
