"use client";

import { useCallback, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Lightbox } from "@/components/ui/gallery";

/**
 * Makes any photo block open full-screen on click, in the same viewer as the
 * project galleries. `images[0]` is the photo shown; any further images can
 * be paged through from there (e.g. a project's gallery after its hero).
 */
export function ZoomOpen({
  images,
  alt,
  className,
  children,
}: {
  images: string[];
  alt: string;
  className?: string;
  children: ReactNode;
}) {
  const [openAt, setOpenAt] = useState<number | null>(null);
  const openerRef = useRef<HTMLButtonElement>(null);

  const close = useCallback(() => {
    setOpenAt(null);
    openerRef.current?.focus();
  }, []);

  const step = useCallback(
    (delta: number) =>
      setOpenAt((i) =>
        i === null ? i : (i + delta + images.length) % images.length,
      ),
    [images.length],
  );

  return (
    <>
      <button
        ref={openerRef}
        type="button"
        onClick={() => setOpenAt(0)}
        aria-label={`${alt} — powiększ zdjęcie`}
        className={cn(
          "group relative block cursor-zoom-in overflow-hidden text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold",
          className,
        )}
      >
        {children}
      </button>

      <Lightbox
        images={images}
        alt={alt}
        openAt={openAt}
        onClose={close}
        onStep={step}
      />
    </>
  );
}
