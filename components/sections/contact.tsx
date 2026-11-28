import { SectionLabel } from "@/components/ui/section-label";
import { Heading } from "@/components/ui/heading";
import { Monogram } from "@/components/ui/monogram";
import { LeadForm } from "@/components/lead-form";
import { Reveal } from "@/components/reveal";
import { StudioMap } from "@/components/ui/studio-map";
import { addressLine, displayHours } from "@/lib/display";
import type { ContactConfig } from "@/lib/site-config";

/** Opens the WhatsApp chat with this text already typed in. */
const WA_GREETING = "Dzień dobry, chciałbym umówić wizytę w Primero Studio.";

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
}: {
  contact: ContactConfig;
  /** Opening hours from the CMS settings — the same source as the footer. */
  hours?: { days: string; hours: string }[];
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
          note: "",
          href: `${contact.whatsappUrl}?text=${encodeURIComponent(WA_GREETING)}`,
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
              Zadzwoń, napisz albo zostaw zgłoszenie. Oględziny i wycena na
              miejscu są bezpłatne.
            </p>
          </Reveal>
        </div>

        {/* ── Contacts + map | form ──────────────────────────── */}
        <div className="mt-12 grid grid-cols-1 gap-5 lg:mt-16 lg:grid-cols-12 lg:gap-6">
          <div className="flex flex-col gap-4 lg:col-span-5">
            {actions.map((a, i) => (
              <Reveal key={a.key} delay={0.12 + i * 0.06}>
                <a
                  href={a.href}
                  target={a.external ? "_blank" : undefined}
                  rel={a.external ? "noreferrer" : undefined}
                  className={
                    a.primary
                      ? "group flex items-center gap-5 rounded-2xl border border-gold/50 bg-gold/[0.06] p-5 transition-colors duration-500 ease-lux hover:border-gold sm:p-6"
                      : "group flex items-center gap-5 rounded-2xl border border-cream/12 bg-wine/40 p-5 transition-colors duration-500 ease-lux hover:border-champagne/50 sm:p-6"
                  }
                >
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-cream/15 text-gold">
                    {a.icon}
                  </span>
                  <span className="min-w-0 flex-1">
                    <Caption>{a.label}</Caption>
                    <span
                      className={
                        a.primary
                          ? "mt-1.5 block font-display text-xl font-semibold text-gold"
                          : "mt-1.5 block font-display text-lg font-semibold text-cream transition-colors duration-300 group-hover:text-gold"
                      }
                    >
                      {a.value}
                    </span>
                  </span>
                  <Arrow className="shrink-0 text-cream/40 transition-transform duration-500 ease-lux group-hover:translate-x-1 group-hover:text-gold" />
                </a>
              </Reveal>
            ))}

            <Reveal delay={0.3}>
              <div className="overflow-hidden rounded-2xl border border-cream/12 bg-wine/40">
                <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 px-5 py-4 sm:px-6">
                  <Caption>Godziny pracy</Caption>
                  <span className="font-sans text-sm text-cream/85">
                    {hourRows.map((h) => `${h.days}: ${h.hours}`).join(" · ")}
                  </span>
                </div>
                {contact.mapsUrl && (
                  <StudioMap
                    href={contact.mapsUrl}
                    zoom={12}
                    mobileZoom={11}
                    className="h-56 border-t border-cream/10"
                  />
                )}
              </div>
            </Reveal>

            <Reveal delay={0.35}>
              <p className="flex flex-wrap gap-x-8 gap-y-2 px-1 font-sans text-sm text-cream/55">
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
          </div>

          <div className="lg:col-span-7">
            <Reveal delay={0.15} className="lg:sticky lg:top-24">
              <LeadForm
                deliveryEnabled={contact.leadDeliveryEnabled}
                fallbackUrl={contact.whatsappUrl ?? contact.instagramUrl}
              />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
