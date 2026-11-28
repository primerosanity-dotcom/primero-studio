"use client";

import { useState } from "react";

const DEFAULT_TEXT = "Dzień dobry, chciałbym umówić wizytę w Primero Studio.";

const inputCls =
  "w-full resize-y border-b border-cream/20 bg-transparent pb-3 pt-1 font-sans text-sm text-cream placeholder:text-cream/35 transition-colors duration-300 hover:border-cream/40 focus:border-gold focus:outline-none focus-visible:ring-2 focus-visible:ring-gold/60 focus-visible:ring-offset-2 focus-visible:ring-offset-wine";

/**
 * A message box that opens a WhatsApp chat with the studio with the typed text
 * already filled in. It is a plain wa.me link, so the site-wide click tracking
 * reports it as click_whatsapp and it works the same on phones and computers.
 */
export function WhatsAppMessage({ whatsappUrl }: { whatsappUrl: string }) {
  const [text, setText] = useState("");
  const message = text.trim() || DEFAULT_TEXT;
  const href = `${whatsappUrl}?text=${encodeURIComponent(message)}`;

  return (
    <div className="rounded-2xl border border-champagne/25 bg-wine px-6 py-6 sm:px-8">
      <label
        htmlFor="wa-message"
        className="font-sans text-[11px] uppercase tracking-[0.32em] text-cream/50"
      >
        Napisz do nas na WhatsApp
      </label>
      <p className="mt-2 font-sans text-sm leading-relaxed text-cream/60">
        Wpisz pytanie, a otworzymy czat z gotową wiadomością.
      </p>
      <textarea
        id="wa-message"
        value={text}
        onChange={(e) => setText(e.target.value)}
        maxLength={1000}
        rows={2}
        placeholder="Np. model auta i czego potrzebuje"
        className={`${inputCls} mt-5`}
      />
      <a
        href={href}
        target="_blank"
        rel="noreferrer"
        className="group mt-6 inline-flex w-full items-center justify-between gap-6 border border-champagne/40 px-6 py-4 font-sans text-[0.66rem] font-medium uppercase tracking-[0.24em] text-cream transition-colors duration-500 ease-lux hover:border-gold hover:text-gold"
      >
        <span>Wyślij na WhatsApp</span>
        <svg
          width="26"
          height="12"
          viewBox="0 0 26 12"
          fill="none"
          aria-hidden
          className="transition-transform duration-500 ease-lux group-hover:translate-x-1"
        >
          <path
            d="M0 6h24M19 1l5 5-5 5"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </a>
    </div>
  );
}
