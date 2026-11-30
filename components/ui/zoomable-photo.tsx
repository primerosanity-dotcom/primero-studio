"use client";

import { useCallback, useRef, useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/cn";
import { Lightbox } from "@/components/ui/gallery";

/**
 * A single photo that opens full-screen on click (same viewer as the
 * project galleries). Escape, the close button or a click outside closes it.
 */
export function ZoomablePhoto({
  src,
  alt,
  sizes = "(max-width: 1024px) 100vw, 45vw",
  className,
}: {
  src: string;
  alt: string;
  sizes?: string;
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const openerRef = useRef<HTMLButtonElement>(null);

  const close = useCallback(() => {
    setOpen(false);
    openerRef.current?.focus();
  }, []);
  const step = useCallback(() => {}, []);

  return (
    <>
      <button
        ref={openerRef}
        type="button"
        onClick={() => setOpen(true)}
        aria-label={`${alt} — powiększ zdjęcie`}
        className={cn(
          "group relative block cursor-zoom-in overflow-hidden bg-cream-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold",
          className,
        )}
      >
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          className="object-cover transition-transform duration-700 ease-lux group-hover:scale-[1.03]"
        />
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-cream/40 via-transparent to-transparent"
        />
        <span
          aria-hidden
          className="pointer-events-none absolute bottom-4 right-4 grid h-10 w-10 place-items-center rounded-full border border-cream/40 bg-ink/35 text-cream backdrop-blur-sm transition-colors duration-300 group-hover:border-gold group-hover:text-gold"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
            <path d="M6 1H1v5M10 1h5v5M6 15H1v-5M10 15h5v-5" />
          </svg>
        </span>
      </button>

      <Lightbox
        images={[src]}
        alt={alt}
        openAt={open ? 0 : null}
        onClose={close}
        onStep={step}
      />
    </>
  );
}
