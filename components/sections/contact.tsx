import Link from "next/link";
import { SectionLabel } from "@/components/ui/section-label";
import { Heading } from "@/components/ui/heading";
import { Monogram } from "@/components/ui/monogram";
import { LeadForm } from "@/components/lead-form";
import { Reveal } from "@/components/reveal";
import { StudioMap } from "@/components/ui/studio-map";
import { WhatsAppMessage } from "@/components/whatsapp-message";
import { addressLine, displayHours } from "@/lib/display";
import { WINTER_NOTE } from "@/lib/pricing";
import type { ContactConfig } from "@/lib/site-config";
import type { Service } from "@/lib/services";

/** Packages people ask about most — shown at the bottom with their price. */
const POPULAR_SLUGS = [
  "pranie-wnetrza",
  "ochrona-na-zime",
  "polerowanie-wosk",
  "polerowanie-ceramika-1-rok",
];

const S = { stroke: "currentColor", strokeWidth: 1.3, fill: "none" } as const;

const Icons = {
  phone: (
    <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden {...S}>
      <rect x="7.5" y="3" width="9" height="18" rx="2.2" />
      <path d="M11 18h2" strokeLinecap="round" />
    </svg>
  ),
  whatsapp: (
    // Official WhatsApp glyph (Simple Icons) — the outline version was unclear.
    <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  ),
  instagram: (
    <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden {...S}>
      <rect x="4" y="4" width="16" height="16" rx="4.5" />
      <circle cx="12" cy="12" r="3.4" />
      <circle cx="16.6" cy="7.4" r="0.5" fill="currentColor" stroke="none" />
    </svg>
  ),
  email: (
    <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden {...S}>
      <rect x="3.5" y="5.5" width="17" height="13" rx="2" />
      <path d="m5 7 7 5.5L19 7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  pin: (
    <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden {...S}>
      <path d="M12 21s6-4.8 6-10a6 6 0 1 0-12 0c0 5.2 6 10 6 10z" />
      <circle cx="12" cy="11" r="2.1" />
    </svg>
  ),
  clock: (
    <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden {...S}>
      <circle cx="12" cy="12" r="8" />
      <path d="M12 8v4.2l2.8 1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
};

function Arrow({ className }: { className?: string }) {
  return (
    <svg
      width="22"
      height="10"
      viewBox="0 0 26 12"
      fill="none"
      aria-hidden
      className={className}
    >
      <path
        d="M0 6h24M19 1l5 5-5 5"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Small uppercase caption used across the site. */
function Caption({ children }: { children: React.ReactNode }) {
  return (
    <span className="block font-sans text-[10px] uppercase tracking-[0.32em] text-cream/45">
      {children}
    </span>
  );
}

export function Contact({
  contact,
  hours = [],
  packages = [],
  winter = false,
}: {
  contact: ContactConfig;
  /** Opening hours from the CMS settings — the same source as the footer. */
  hours?: { days: string; hours: string }[];
  /** Packages from the CMS; the popular ones are listed with prices. */
  packages?: Service[];
  /** Show the winter price-list note under the popular packages. */
  winter?: boolean;
}) {
  const address = contact.addressLines.length
    ? addressLine(contact.addressLines)
    : null;
  const hourRows = displayHours(hours);

  // The three things people open this page for.
  const actions = [
    contact.phoneHref && contact.phoneDisplay
      ? {
          key: "phone",
          icon: Icons.phone,
          label: "Zadzwoń",
          value: contact.phoneDisplay,
          note: "Odbieramy codziennie w godzinach pracy",
          href: contact.phoneHref,
          external: false,
          primary: true,
        }
      : null,
    contact.whatsappUrl
      ? {
          key: "whatsapp",
          icon: Icons.whatsapp,
          label: "WhatsApp",
          value: "Napisz do nas",
          note: "Odpowiadamy szybko, także w weekend",
          href: contact.whatsappUrl,
          external: true,
          primary: false,
        }
      : null,
    address && contact.mapsUrl
      ? {
          key: "map",
          icon: Icons.pin,
          label: "Dojazd",
          value: address,
          note: "Wyznacz trasę w Mapach Google",
          href: contact.mapsUrl,
          external: true,
          primary: false,
        }
      : null,
  ].filter((a): a is NonNullable<typeof a> => Boolean(a));

  const popular = POPULAR_SLUGS.map((slug) =>
    packages.find((p) => p.slug === slug),
  ).filter((p): p is Service => Boolean(p));

  return (
    <section
      id="kontakt"
      data-section-theme="dark"
      className="relative overflow-hidden bg-wine-deep text-cream"
    >
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(100% 80% at 85% 12%, rgba(124,32,48,0.32), transparent 55%), #150406",
        }}
      />

      {/* Faint monogram watermark */}
      <div
        aria-hidden
        className="pointer-events-none absolute right-[-6%] top-16 hidden text-gold/[0.04] lg:block"
      >
        <Monogram className="h-[80vh] w-auto" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1500px] px-6 pb-16 pt-28 lg:px-12 lg:pb-24 lg:pt-40">
        {/* ── Heading ───────────────────────────────────────── */}
        <div className="max-w-3xl">
          <Reveal>
            <SectionLabel index="07">Kontakt</SectionLabel>
          </Reveal>
          <Reveal delay={0.05}>
            <Heading
              as="h1"
              variant="elegant"
              className="mt-8 text-[clamp(2.2rem,5vw,4.5rem)] gold-metallic"
            >
              Umów wizytę
              <br />w Primero Studio.
            </Heading>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-7 max-w-xl font-sans text-base leading-relaxed text-cream/65">
              Zadzwoń, napisz albo przyjedź. Oględziny i wycena na miejscu są
              bezpłatne, bez zaliczki.
            </p>
          </Reveal>
        </div>

        {/* ── Three actions ─────────────────────────────────── */}
        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-3 lg:mt-16 lg:gap-5">
          {actions.map((a, i) => (
            <Reveal key={a.key} delay={0.12 + i * 0.06}>
              <a
                href={a.href}
                target={a.external ? "_blank" : undefined}
                rel={a.external ? "noreferrer" : undefined}
                className={
                  a.primary
                    ? "group flex h-full flex-col justify-between rounded-2xl border border-gold/50 bg-gold/[0.06] p-6 transition-colors duration-500 ease-lux hover:border-gold sm:p-7"
                    : "group flex h-full flex-col justify-between rounded-2xl border border-cream/12 bg-wine/40 p-6 transition-colors duration-500 ease-lux hover:border-champagne/50 sm:p-7"
                }
              >
                <div className="flex items-center justify-between">
                  <span className="grid h-11 w-11 place-items-center rounded-full border border-cream/15 text-gold">
                    {a.icon}
                  </span>
                  <Arrow className="text-cream/40 transition-transform duration-500 ease-lux group-hover:translate-x-1 group-hover:text-gold" />
                </div>
                <div className="mt-8">
                  <Caption>{a.label}</Caption>
                  <span
                    className={
                      a.primary
                        ? "mt-2 block font-display text-2xl font-semibold text-gold"
                        : "mt-2 block font-display text-xl font-semibold text-cream transition-colors duration-300 group-hover:text-gold"
                    }
                  >
                    {a.value}
                  </span>
                  <span className="mt-2 block font-sans text-[13px] text-cream/50">
                    {a.note}
                  </span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>

        {/* Instagram + e-mail — secondary, one line */}
        <Reveal delay={0.3}>
          <p className="mt-5 flex flex-wrap gap-x-8 gap-y-2 font-sans text-sm text-cream/55">
            <a
              href={contact.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 transition-colors hover:text-gold"
            >
              <span className="text-gold">{Icons.instagram}</span>
              {contact.instagramHandle}
            </a>
            {contact.email && (
              <a
                href={`mailto:${contact.email}`}
                className="inline-flex items-center gap-2 transition-colors hover:text-gold"
              >
                <span className="text-gold">{Icons.email}</span>
                {contact.email}
              </a>
            )}
          </p>
        </Reveal>

        {/* ── Form + WhatsApp / hours & map ─────────────────── */}
        <div className="mt-14 grid grid-cols-1 gap-5 lg:mt-20 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal delay={0.1} className="h-full">
              <LeadForm
                deliveryEnabled={contact.leadDeliveryEnabled}
                fallbackUrl={contact.whatsappUrl ?? contact.instagramUrl}
              />
            </Reveal>
          </div>

          <div className="flex flex-col gap-5 lg:col-span-5">
            {contact.whatsappUrl && (
              <Reveal delay={0.15}>
                <WhatsAppMessage whatsappUrl={contact.whatsappUrl} />
              </Reveal>
            )}

            <Reveal delay={0.2} className="flex-1">
              <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-cream/12 bg-wine/40">
                <div className="grid grid-cols-2 gap-6 p-6 sm:p-7">
                  <div>
                    <Caption>Godziny pracy</Caption>
                    <div className="mt-2 space-y-0.5">
                      {hourRows.map((h) => (
                        <p
                          key={h.days}
                          className="font-sans text-sm text-cream/85"
                        >
                          {h.days}: {h.hours}
                        </p>
                      ))}
                    </div>
                  </div>
                  {address && (
                    <div>
                      <Caption>Adres</Caption>
                      <p className="mt-2 font-sans text-sm text-cream/85">
                        {address}
                      </p>
                    </div>
                  )}
                </div>
                {contact.mapsUrl && (
                  <StudioMap
                    href={contact.mapsUrl}
                    zoom={12}
                    mobileZoom={11}
                    className="min-h-[13rem] flex-1 border-t border-cream/10"
                  />
                )}
              </div>
            </Reveal>
          </div>
        </div>

        {/* ── Popular packages ──────────────────────────────── */}
        {popular.length > 0 && (
          <div className="mt-14 lg:mt-20">
            <Reveal>
              <div className="flex flex-wrap items-end justify-between gap-4">
                <Caption>Najczęściej wybierane pakiety</Caption>
                <Link
                  href="/pakiety"
                  className="font-sans text-[11px] uppercase tracking-[0.24em] text-champagne transition-colors hover:text-gold"
                >
                  Pełny cennik →
                </Link>
              </div>
            </Reveal>
            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {popular.map((p, i) => (
                <Reveal key={p.slug} delay={0.05 + i * 0.05}>
                  <Link
                    href={`/pakiety/${p.slug}`}
                    className="group flex h-full flex-col justify-between rounded-2xl border border-cream/12 bg-wine/40 p-6 transition-colors duration-500 ease-lux hover:border-champagne/50"
                  >
                    <span className="font-display text-base font-semibold uppercase tracking-[0.1em] text-cream transition-colors duration-300 group-hover:text-champagne">
                      {p.name}
                    </span>
                    <span className="mt-6 flex items-center justify-between">
                      <span className="font-display text-2xl font-bold text-gold">
                        {p.price}
                      </span>
                      <Arrow className="text-cream/40 transition-transform duration-500 ease-lux group-hover:translate-x-1 group-hover:text-gold" />
                    </span>
                  </Link>
                </Reveal>
              ))}
            </div>
            {winter && (
              <p className="mt-4 font-sans text-[11px] text-cream/40">
                {WINTER_NOTE} Ostateczną wycenę potwierdzamy po oględzinach.
              </p>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
