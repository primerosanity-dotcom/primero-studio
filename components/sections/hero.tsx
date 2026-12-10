"use client";

import { useState } from "react";
import { getImageProps } from "next/image";
import { isSanity, sanityLoader } from "@/components/ui/smart-image";
import Link from "next/link";
import { Heading } from "@/components/ui/heading";
import { ArrowButton } from "@/components/ui/arrow-button";
import { ScrollCue } from "@/components/ui/scroll-cue";
import { BookingModal } from "@/components/booking-modal";

/**
 * Entrance animations are plain CSS (globals.css: hero-rise / hero-fade /
 * hero-zoom), not JS variants. With JS-driven variants the heading and the
 * lead paragraph sat at opacity 0 until hydration, so on a phone the LCP text
 * appeared ~3 s late. CSS starts on first paint, and the LCP elements (H1,
 * paragraph, photo) only move — they are never hidden.
 */
const delay = (i: number) => ({ "--d": `${0.1 + i * 0.08}s` }) as React.CSSProperties;

const KEYWORDS = ["Polerowanie", "Ceramika", "Wosk", "Pranie tapicerki", "PDR"];

// Generic on purpose: the photo is swapped in Sanity, the alt would go stale.
const HERO_ALT = "Samochód po detailingu w Primero Studio w Łodzi";

export function Hero({
  desktopSrc,
  mobileSrc,
  deliveryEnabled,
  fallbackUrl,
}: {
  desktopSrc: string;
  mobileSrc: string;
  deliveryEnabled: boolean;
  fallbackUrl: string;
}) {
  const [bookingOpen, setBookingOpen] = useState(false);
  // One <picture> instead of two hidden/shown <Image>s: with two, both carried
  // `priority`, so every phone downloaded the 2400px desktop shot as well —
  // the LCP image. The browser now fetches only the source that matches.
  const common = { alt: HERO_ALT, fill: true, sizes: "100vw", quality: 80 };
  const {
    props: { srcSet: desktopSet },
  } = getImageProps({
    ...common,
    src: desktopSrc,
    ...(isSanity(desktopSrc) ? { loader: sanityLoader } : {}),
  });
  const {
    props: { srcSet: mobileSet, ...img },
  } = getImageProps({
    ...common,
    src: mobileSrc,
    ...(isSanity(mobileSrc) ? { loader: sanityLoader } : {}),
  });

  return (
    <section
      id="studio"
      data-section-theme="dark"
      className="relative min-h-[100dvh] overflow-hidden bg-wine-deep text-cream"
    >
      {/* ── Full-bleed background photo (art-directed) ─────── */}
      <div className="hero-zoom absolute inset-0">
        {/* Landscape crop from 640px up, dedicated portrait crop below. */}
        <picture>
          <source media="(min-width: 640px)" srcSet={desktopSet} sizes="100vw" />
          <img
            {...img}
            alt={HERO_ALT}
            srcSet={mobileSet}
            loading="eager"
            fetchPriority="high"
            className="object-cover object-[center_top] sm:object-center"
          />
        </picture>
      </div>

      {/* Readability scrims: darken the left (text) and the bottom */}
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(100deg, rgba(16,3,6,0.94) 0%, rgba(16,3,6,0.6) 34%, rgba(16,3,6,0.08) 66%, rgba(16,3,6,0) 100%), linear-gradient(to top, rgba(16,3,6,0.92) 0%, rgba(16,3,6,0) 42%)",
        }}
      />

      {/* ── Content ───────────────────────────────────────── */}
      <div className="relative z-10 mx-auto flex min-h-[100dvh] max-w-[1500px] items-center px-6 pb-36 pt-28 lg:px-12">
        <div className="max-w-3xl">
          <Heading
            as="h1"
            variant="elegant"
            className="text-[clamp(1.75rem,7.6vw,4.5rem)]"
          >
            {/* The search phrase rides in the H1 as a quiet eyebrow, so the
                display line can stay a slogan. */}
            <span
              style={delay(0)}
              className="hero-rise mb-6 block font-sans text-[11px] font-medium tracking-[0.34em] text-champagne/90"
            >
              Auto detailing · Łódź
            </span>
            <span
              style={delay(1)}
              className="hero-rise gold-metallic block whitespace-nowrap"
            >
              Pielęgnacja aut
            </span>
            <span
              style={delay(2)}
              className="hero-rise gold-metallic block whitespace-nowrap"
            >
              w każdym detalu.
            </span>
          </Heading>

          <div
            style={delay(3)}
            className="hero-fade mt-8 h-px w-14 bg-champagne/60"
          />

          <p
            style={delay(4)}
            className="hero-rise mt-7 max-w-sm font-sans text-base leading-relaxed text-cream/75"
          >
            Polerowanie lakieru, powłoki ceramiczne, wosk i pranie tapicerki
            w&nbsp;Łodzi. Bezpłatna wycena na miejscu.
          </p>

          <div
            style={delay(5)}
            className="hero-fade mt-10"
          >
            <ArrowButton
              href="/kontakt"
              tone="dark"
              className="gap-8"
              onClick={(e) => {
                // /kontakt stays the no-JS fallback; with JS the form opens in place.
                e.preventDefault();
                setBookingOpen(true);
              }}
            >
              Umów wizytę
            </ArrowButton>
          </div>
        </div>
      </div>

      {/* ── Bottom: counter · scroll, then keyword strip ── */}
      <div className="absolute inset-x-0 bottom-0 z-10">
        <div
          style={{ "--d": "0.6s" } as React.CSSProperties}
          className="hero-fade mx-auto grid max-w-[1500px] grid-cols-[1fr_auto_1fr] items-center px-6 pb-5 lg:px-12"
        >
          <div className="flex items-center gap-6">
            <span className="font-sans text-[11px] tracking-[0.3em] text-cream/60">
              01 <span className="text-cream/30">/ 08</span>
            </span>
            <span aria-hidden className="h-9 w-px bg-cream/20" />
          </div>
          <Link
            href="#pakiety"
            aria-label="Przewiń do pakietów"
            className="transition-opacity duration-300 hover:opacity-80"
          >
            <ScrollCue label="Scroll" />
          </Link>
          <span aria-hidden />
        </div>

        <div
          style={{ "--d": "0.7s" } as React.CSSProperties}
          className="hero-fade border-t border-cream/10"
        >
          <div className="mx-auto flex max-w-[1500px] flex-wrap items-center justify-center gap-x-6 gap-y-2 px-6 py-4 font-sans text-[10px] uppercase tracking-[0.3em] text-cream/55 lg:px-12">
            {KEYWORDS.map((k, i) => (
              <span key={k} className="flex items-center gap-6">
                {i > 0 && <span className="h-1 w-1 rounded-full bg-gold/60" />}
                {k}
              </span>
            ))}
          </div>
        </div>
      </div>

      <BookingModal
        open={bookingOpen}
        onClose={() => setBookingOpen(false)}
        deliveryEnabled={deliveryEnabled}
        fallbackUrl={fallbackUrl}
      />
    </section>
  );
}
