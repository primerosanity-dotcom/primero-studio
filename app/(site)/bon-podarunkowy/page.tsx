import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getPackages, getSettings } from "@/lib/content";
import { LeadSection } from "@/components/sections/lead-section";
import { Faq } from "@/components/sections/faq";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbSchema, OG_SHARED } from "@/lib/seo";
import { SectionLabel } from "@/components/ui/section-label";
import { Heading } from "@/components/ui/heading";
import { ArrowButton } from "@/components/ui/arrow-button";
import { RelatedLinks } from "@/components/ui/related-links";
import { Reveal } from "@/components/reveal";
import { InfoCard } from "@/components/sections/service-detail";
import {
  CheckList,
  MetaTiles,
  Panel,
  Steps,
} from "@/components/sections/landing-blocks";
import { displayHours } from "@/lib/display";
import {
  VOUCHER_BACK_IMAGE,
  VOUCHER_BUY_STEPS,
  VOUCHER_FAQ,
  VOUCHER_IMAGE,
  VOUCHER_OCCASIONS,
  VOUCHER_PACKAGE_IDEAS,
  VOUCHER_PATH,
  VOUCHER_TERMS,
  VOUCHER_USE_STEPS,
} from "@/lib/gift-voucher";

const DESCRIPTION =
  "Bon podarunkowy na detailing w Łodzi — na dowolną kwotę lub wybrany pakiet, z terminem ważności do wyboru. Płatność gotówką, kartą, BLIK lub przelewem.";

export const metadata: Metadata = {
  title: { absolute: "Bon podarunkowy na detailing auta Łódź | Primero Studio" },
  description: DESCRIPTION,
  alternates: { canonical: VOUCHER_PATH },
  openGraph: {
    ...OG_SHARED,
    title: "Bon podarunkowy — prezent dla kierowcy | Primero Studio",
    description: DESCRIPTION,
    url: VOUCHER_PATH,
    type: "article",
    images: [VOUCHER_IMAGE],
  },
};

export default async function VoucherPage() {
  const [packages, { contact, hours }] = await Promise.all([
    getPackages(),
    getSettings(),
  ]);
  const ideas = VOUCHER_PACKAGE_IDEAS.map((slug) =>
    packages.find((p) => p.slug === slug),
  ).filter((p): p is NonNullable<typeof p> => Boolean(p));
  const opening = displayHours(hours)
    .map((h) => `${h.days}: ${h.hours}`)
    .join(", ");

  return (
    <>
      <JsonLd
        schema={breadcrumbSchema([
          { name: "Strona główna", path: "/" },
          { name: "Bon podarunkowy", path: VOUCHER_PATH },
        ])}
      />

      <section
        id="bon"
        data-section-theme="dark"
        className="relative overflow-hidden bg-wine-deep text-cream"
      >
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(90% 70% at 85% 8%, rgba(124,32,48,0.3), transparent 55%), #150406",
          }}
        />

        <div className="relative z-10 mx-auto max-w-[1500px] px-6 pb-16 pt-28 lg:px-12 lg:pb-24 lg:pt-40">
          <Reveal>
            <div className="flex items-center gap-3 font-sans text-[11px] uppercase tracking-[0.28em] text-cream/45">
              <Link href="/" className="transition-colors hover:text-gold">
                Studio
              </Link>
              <span className="text-cream/25">/</span>
              <span className="text-cream/70">Bon podarunkowy</span>
            </div>
          </Reveal>

          {/* Header */}
          <div className="mt-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
            <div>
              <Reveal>
                <SectionLabel index="—">Prezent</SectionLabel>
              </Reveal>
              <Reveal delay={0.05}>
                <Heading
                  as="h1"
                  variant="elegant"
                  className="mt-8 text-[clamp(2.2rem,5vw,4.2rem)]"
                >
                  <span className="gold-metallic block">Bon podarunkowy</span>
                  <span className="mt-4 block max-w-md font-sans text-lg font-normal normal-case leading-relaxed tracking-normal text-cream/80">
                    Prezent dla kierowcy — detailing auta w Łodzi
                  </span>
                </Heading>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-6 max-w-xl font-sans text-base leading-relaxed text-cream/60">
                  Na dowolną kwotę albo na wybrany pakiet. Ty decydujesz o
                  wartości i terminie ważności, a my przygotujemy elegancki bon
                  do odebrania w studiu.
                </p>
              </Reveal>
              <Reveal delay={0.15}>
                <div className="mt-8 flex flex-wrap items-center gap-6">
                  <ArrowButton href="#kontakt-form" tone="dark">
                    Zamów bon
                  </ArrowButton>
                  {contact.phoneHref && contact.phoneDisplay && (
                    <a
                      href={contact.phoneHref}
                      className="font-sans text-[0.7rem] font-medium uppercase tracking-[0.24em] text-cream/60 transition-colors duration-300 hover:text-champagne"
                    >
                      {contact.phoneDisplay}
                    </a>
                  )}
                </div>
              </Reveal>
            </div>

            <Reveal delay={0.15}>
              <div className="relative aspect-[1241/585] w-full overflow-hidden rounded-2xl shadow-[0_30px_80px_-30px_rgba(0,0,0,0.8)]">
                <Image
                  src={VOUCHER_IMAGE}
                  alt="Bon podarunkowy Primero.Studio — Podaruj autu nowy blask"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="object-cover"
                />
              </div>
            </Reveal>
          </div>

          <MetaTiles
            items={[
              { label: "Wartość", value: "Dowolna kwota" },
              { label: "Albo", value: "Wybrany pakiet" },
              { label: "Ważność", value: "Do wyboru" },
              { label: "Odbiór", value: "W studiu, Łódź" },
            ]}
          />

          {/* Occasions + payment */}
          <div className="mt-16 grid grid-cols-1 gap-4 md:grid-cols-2 lg:mt-24">
            <Reveal>
              <InfoCard label="Na jaką okazję">
                <CheckList items={VOUCHER_OCCASIONS} />
              </InfoCard>
            </Reveal>
            <Reveal delay={0.05}>
              <InfoCard label="Płatność">
                <CheckList
                  items={[
                    "Gotówka, karta lub BLIK — w studiu",
                    "Przelew na konto",
                    "Faktura VAT na życzenie — także na firmę",
                  ]}
                />
              </InfoCard>
            </Reveal>
          </div>

          {/* How to buy */}
          <Panel label="Jak kupić" title="Bon gotowy w trzech krokach." className="mt-6">
            <Steps steps={VOUCHER_BUY_STEPS} />
            {opening && (
              <p className="mt-6 font-sans text-[11px] uppercase tracking-[0.18em] text-champagne">
                Studio: ul. Papiernicza 7R, Łódź · {opening}
              </p>
            )}
          </Panel>

          {/* How to use + terms */}
          <Panel label="Realizacja" title="Jak zrealizować bon." className="mt-6">
            <Steps steps={VOUCHER_USE_STEPS} />
          </Panel>

          <div className="mt-6 grid grid-cols-1 items-center gap-6 lg:grid-cols-[1fr_1fr]">
            <Reveal>
              <InfoCard label="Warunki bonu">
                <CheckList items={VOUCHER_TERMS} />
              </InfoCard>
            </Reveal>
            <Reveal delay={0.05}>
              <div className="relative aspect-[1241/585] w-full overflow-hidden rounded-2xl">
                <Image
                  src={VOUCHER_BACK_IMAGE}
                  alt="Tył bonu podarunkowego: wartość, od, dla, numer bonu, termin ważności i instrukcja realizacji"
                  fill
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="object-cover"
                />
              </div>
            </Reveal>
          </div>

          <RelatedLinks
            label="Pomysły na prezent — pakiety"
            items={ideas.map((p) => ({
              href: `/pakiety/${p.slug}`,
              title: p.name,
              image: p.image,
              meta: p.price,
            }))}
          />
        </div>
      </section>

      <Faq items={VOUCHER_FAQ} title="Bon podarunkowy — pytania." />
      <LeadSection />
    </>
  );
}
