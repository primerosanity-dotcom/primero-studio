"use client";

import { useCallback, useRef, useState } from "react";
import Image from "@/components/ui/smart-image";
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
