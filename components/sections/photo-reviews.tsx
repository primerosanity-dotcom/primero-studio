import Image from "next/image";
import { SectionLabel } from "@/components/ui/section-label";
import { Heading } from "@/components/ui/heading";
import { Reveal } from "@/components/reveal";
import { GoogleG } from "@/components/sections/reviews";
import { PHOTO_REVIEWS } from "@/lib/photo-reviews";
import { GOOGLE_REVIEWS_URL } from "@/lib/reviews";

/** Avatar colours — the same pairs the "Opinie" section uses. */
const TONES = [
  "bg-champagne text-wine-deep",
  "bg-ink text-cream",
  "bg-gold text-wine-deep",
];

/**
 * Google reviews that come with a photo of the client's car. Same look as the
 * "Opinie" section; every card opens that exact review in Google Maps.
 */
export function PhotoReviews({
  index = "—",
  title = "Opinie klientów ze zdjęciami aut.",
}: {
  index?: string;
  title?: string;
}) {
  return (
    <section
      id="opinie-zdjecia"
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
              variant="strong"
              className="mt-8 text-[clamp(2rem,4.6vw,4rem)] text-ink"
            >
              {title}
            </Heading>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-8 max-w-xl font-sans text-base leading-relaxed text-ink/65">
              Prawdziwe opinie z Google, do których klienci dodali zdjęcia
              swoich aut. Kliknij opinię, aby przeczytać ją w Mapach Google.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {PHOTO_REVIEWS.map((r, i) => (
            <Reveal key={r.url} delay={0.05 + (i % 3) * 0.08}>
              <a
                href={r.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Opinia: ${r.name} — przeczytaj w Google Maps`}
                className="block h-full"
              >
                <figure className="flex h-full flex-col overflow-hidden rounded-2xl border border-ink/10 bg-cream-soft/60 transition-colors duration-500 ease-lux hover:border-champagne/60">
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-wine-deep">
                    <Image
                      src={`${r.photo}=w900`}
                      alt={`${r.car} — zdjęcie klienta z opinii Google o Primero Studio`}
                      fill
                      // Served straight from Google's CDN, already sized by
                      // the =w900 suffix (no Vercel image optimisation).
                      unoptimized
                      className="object-cover"
                      style={
                        r.zoom
                          ? { transform: `scale(${r.zoom.scale})`, transformOrigin: r.zoom.origin }
                          : undefined
                      }
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center gap-3">
                      <span
                        className={`grid h-10 w-10 place-items-center rounded-full font-display text-sm font-semibold ${TONES[i % TONES.length]}`}
                      >
                        {r.name.charAt(0).toUpperCase()}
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
                    <span
                      className="mt-4 text-sm tracking-[0.15em] text-gold"
                      aria-label="5 na 5"
                    >
                      ★★★★★
                    </span>
                    <blockquote className="mt-3 line-clamp-[7] font-sans text-sm leading-relaxed text-ink/70">
                      {r.text}
                    </blockquote>
                    <span className="mt-auto pt-5 font-sans text-[0.66rem] font-medium uppercase tracking-[0.22em] text-champagne">
                      Zobacz opinię w Google
                    </span>
                  </div>
                </figure>
              </a>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <a
            href={GOOGLE_REVIEWS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-10 inline-flex items-center gap-3 font-sans text-[0.68rem] font-medium uppercase tracking-[0.26em] text-champagne transition-colors duration-300 hover:text-ink lg:mt-12"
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
        </Reveal>
      </div>
    </section>
  );
}
