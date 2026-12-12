import type { Metadata } from "next";
import Link from "next/link";
import { getPackage, getPackages, getSettings } from "@/lib/content";
import { LeadSection } from "@/components/sections/lead-section";
import { Faq } from "@/components/sections/faq";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbSchema, OG_SHARED, serviceSchema } from "@/lib/seo";
import { SectionLabel } from "@/components/ui/section-label";
import { Heading } from "@/components/ui/heading";
import { MediaSlot } from "@/components/ui/media-slot";
import { ArrowButton } from "@/components/ui/arrow-button";
import { RelatedLinks } from "@/components/ui/related-links";
import { Reveal } from "@/components/reveal";
import { InfoCard } from "@/components/sections/service-detail";
import { GiftPanel } from "@/components/sections/gift-panel";
import { hasGift } from "@/lib/gift";
import {
  CheckList,
  MetaTiles,
  Panel,
  Steps,
  VariantCard,
} from "@/components/sections/landing-blocks";
import {
  NEW_CAR_CARE,
  NEW_CAR_DURATION,
  NEW_CAR_EFFECT,
  NEW_CAR_FAQ,
  NEW_CAR_IMAGE,
  NEW_CAR_PRICE_FROM,
  NEW_CAR_PROBLEM,
  NEW_CAR_SLUG,
  NEW_CAR_STEPS,
  NEW_CAR_VARIANTS,
  newCarIncludes,
} from "@/lib/new-car";

const PATH = `/pakiety/${NEW_CAR_SLUG}`;
const NAME = "Ceramika na nowe auto";
const TAGLINE = "Ceramika dla auta prosto z salonu";

const DESCRIPTION =
  "Powłoka ceramiczna na nowe auto w Łodzi — zabezpieczenie lakieru nowego auta z polerowaniem, na 3, 4 lub 5 lat. Cena od 1 400 zł, 24 godziny.";

export const metadata: Metadata = {
  title: { absolute: "Ceramika na nowe auto Łódź — powłoka ceramiczna | Primero Studio" },
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: {
    ...OG_SHARED,
    title: `${NAME} — ${TAGLINE} | Primero Studio`,
    description: DESCRIPTION,
    url: PATH,
    type: "article",
    images: [NEW_CAR_IMAGE],
  },
};

export default async function NewCarPage() {
  const [pkg, all, { contact }] = await Promise.all([
    getPackage(NEW_CAR_SLUG),
    getPackages(),
    getSettings(),
  ]);
  // Own photo: a new car with a gift bow in the studio.
  const image = NEW_CAR_IMAGE;
  const others = all.filter((s) => s.slug !== NEW_CAR_SLUG);
  const fallbackUrl = contact.whatsappUrl ?? contact.instagramUrl;

  return (
    <>
      <JsonLd
        schema={breadcrumbSchema([
          { name: "Strona główna", path: "/" },
          { name: "Pakiety", path: "/pakiety" },
          { name: NAME, path: PATH },
        ])}
      />
      <JsonLd
        schema={serviceSchema({
          name: `${NAME} — powłoka ceramiczna i zabezpieczenie lakieru nowego auta`,
          serviceType: "Powłoka ceramiczna na nowe auto",
          description: `${NEW_CAR_PROBLEM} ${DESCRIPTION}`,
          path: PATH,
          price: NEW_CAR_PRICE_FROM,
          image,
        })}
      />

      <section
        id="usluga"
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
              <Link href="/pakiety" className="transition-colors hover:text-gold">
                Pakiety
              </Link>
              <span className="text-cream/25">/</span>
              <span className="text-cream/70">{NAME}</span>
            </div>
          </Reveal>

          {/* Header */}
          <div className="mt-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
            <div>
              <Reveal>
                <SectionLabel index={pkg?.n ?? "—"}>Pakiet</SectionLabel>
              </Reveal>
              <Reveal delay={0.05}>
                <Heading
                  as="h1"
                  variant="elegant"
                  className="mt-8 text-[clamp(2.2rem,5vw,4.2rem)]"
                >
                  <span className="gold-metallic block">{NAME}</span>
                  <span className="mt-4 block max-w-md font-sans text-lg font-normal normal-case leading-relaxed tracking-normal text-cream/80">
                    Powłoka ceramiczna i zabezpieczenie lakieru nowego auta w Łodzi
                  </span>
                </Heading>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-6 max-w-xl font-sans text-base leading-relaxed text-cream/60">
                  Jednoetapowe polerowanie i powłoka ceramiczna na 3, 4 lub 5
                  lat. Zostawiasz auto o 9:00, odbierasz następnego dnia o
                  9:00.
                </p>
              </Reveal>
              <Reveal delay={0.15}>
                <div className="mt-8 flex flex-wrap items-center gap-6">
                  <span className="font-display text-3xl font-semibold text-cream">
                    {NEW_CAR_PRICE_FROM}
                  </span>
                  <ArrowButton href="#warianty" tone="dark">
                    Wybierz wariant
                  </ArrowButton>
                </div>
              </Reveal>
            </div>

            <Reveal delay={0.15}>
              <MediaSlot
                src={image}
                alt={`${NAME} — ${TAGLINE}`}
                priority
                zoom
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="aspect-[16/10] w-full rounded-2xl sm:aspect-[16/9] lg:aspect-[4/3]"
              />
            </Reveal>
          </div>

          <MetaTiles
            items={[
              { label: "Cena od", value: NEW_CAR_PRICE_FROM },
              { label: "Czas realizacji", value: NEW_CAR_DURATION },
              { label: "Najlepiej", value: "Zaraz po odbiorze z salonu" },
              { label: "Lokalizacja", value: "Łódź" },
            ]}
          />

          {/* Variants */}
          <div id="warianty" className="scroll-mt-28 pt-16 lg:pt-24">
            <Reveal>
              <SectionLabel index="01">Warianty</SectionLabel>
            </Reveal>
            <Reveal delay={0.05}>
              <Heading
                variant="elegant"
                className="mt-8 text-[clamp(1.9rem,3.6vw,3rem)] gold-metallic"
              >
                Powłoka ceramiczna na 3, 4 lub 5 lat.
              </Heading>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 max-w-2xl font-sans text-base leading-relaxed text-cream/60">
                Zakres prac jest w każdym wariancie ten sam — różni się
                trwałość powłoki ceramicznej.
              </p>
            </Reveal>

            <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
              {NEW_CAR_VARIANTS.map((v, i) => {
                const includes = newCarIncludes(v.years);
                return (
                  <Reveal key={v.name} delay={0.05 + i * 0.05}>
                    <VariantCard
                      n={String(i + 1).padStart(2, "0")}
                      name={v.name}
                      tagline={`Zabezpieczenie lakieru nowego auta na ${v.years}`}
                      price={v.price}
                      duration={NEW_CAR_DURATION}
                      includes={includes}
                      summary={{
                        name: `${NAME} — ${v.name}`,
                        tagline: TAGLINE,
                        price: v.price,
                        cycle: `Raz na ${v.years}`,
                        duration: NEW_CAR_DURATION,
                        includes,
                        prefill: NEW_CAR_SLUG,
                      }}
                      deliveryEnabled={contact.leadDeliveryEnabled}
                      fallbackUrl={fallbackUrl}
                    />
                  </Reveal>
                );
              })}
            </div>
            <p className="mt-6 font-sans text-[11px] leading-relaxed text-cream/35">
              Ceny orientacyjne brutto. Zależą od rozmiaru auta — ostateczną
              cenę potwierdzamy w studiu, oględziny są bezpłatne.
            </p>
          </div>

          {hasGift(NEW_CAR_SLUG) && <GiftPanel className="mt-10" />}

          {/* Why */}
          <div className="mt-16 grid grid-cols-1 gap-4 md:grid-cols-2 lg:mt-24">
            <Reveal>
              <InfoCard label="Po co ceramika na nowe auto">
                <p className="font-sans text-sm leading-relaxed text-cream/70">
                  {NEW_CAR_PROBLEM}
                </p>
              </InfoCard>
            </Reveal>
            <Reveal delay={0.05}>
              <InfoCard label="Efekt">
                <CheckList items={NEW_CAR_EFFECT} />
              </InfoCard>
            </Reveal>
          </div>

          {/* Process */}
          <Panel label="Jak to wygląda" title="Zabezpieczenie lakieru nowego auta w 24 godziny." className="mt-6">
            <Steps steps={NEW_CAR_STEPS} />
          </Panel>

          {/* Care */}
          <Panel label="Po zabiegu" title="Jak dbać o powłokę ceramiczną." className="mt-6">
            <CheckList items={NEW_CAR_CARE} className="mt-6 max-w-3xl" />
          </Panel>

          <RelatedLinks
            label="Pozostałe pakiety"
            headingAs="span"
            items={others.map((o) => ({
              href: `/pakiety/${o.slug}`,
              title: o.name,
              image: o.image,
              meta: o.price,
            }))}
          />
        </div>
      </section>

      <Faq items={NEW_CAR_FAQ} title="Ceramika na nowe auto — pytania." />
      <LeadSection />
    </>
  );
}
