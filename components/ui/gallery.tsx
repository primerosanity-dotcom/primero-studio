"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "@/components/ui/smart-image";
import { AnimatePresence, animate, motion, useMotionValue } from "motion/react";
import { useLenis } from "lenis/react";

const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * Gallery grid with a lightbox. Thumbnails open a full-size view that can be
 * paged with the arrow keys or the on-screen controls; Escape and a click on
 * the backdrop close it. Lenis hijacks the wheel globally, so it is stopped
 * while the lightbox is open — otherwise the page would scroll behind it.
 */
export function Gallery({
  images,
  alt,
}: {
  images: string[];
  alt: string;
}) {
  const [openAt, setOpenAt] = useState<number | null>(null);
  const openerRef = useRef<HTMLButtonElement | null>(null);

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

  if (images.length === 0) return null;

  return (
    <>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {images.map((src, i) => (
          <button
            key={src}
            type="button"
            onClick={(e) => {
              openerRef.current = e.currentTarget;
              setOpenAt(i);
            }}
            aria-label={`${alt} — powiększ zdjęcie ${i + 1}`}
            className="group relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-cream/10 bg-wine-deep transition-colors duration-500 ease-lux hover:border-champagne/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          >
            <Image
              src={src}
              alt={`${alt} — zdjęcie ${i + 1}`}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
              className="object-cover transition-transform duration-700 ease-lux group-hover:scale-105"
            />
          </button>
        ))}
      </div>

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

/**
 * Full-screen photo viewer shared by the gallery and single zoomable photos.
 * Arrow keys / swipe page through `images`; Escape, the close button and a
 * click on the backdrop call `onClose`.
 */
export function Lightbox({
  images,
  alt,
  openAt,
  onClose: close,
  onStep: step,
}: {
  images: string[];
  alt: string;
  openAt: number | null;
  onClose: () => void;
  onStep: (delta: number) => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const lenis = useLenis();

  useEffect(() => {
    if (openAt === null) return;

    if (lenis) lenis.stop();
    else document.documentElement.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      else if (e.key === "ArrowRight") step(1);
      else if (e.key === "ArrowLeft") step(-1);
    };
    document.addEventListener("keydown", onKey);
    const raf = requestAnimationFrame(() => closeRef.current?.focus());

    return () => {
      if (lenis) lenis.start();
      else document.documentElement.style.overflow = "";
      document.removeEventListener("keydown", onKey);
      cancelAnimationFrame(raf);
    };
  }, [openAt, close, step, lenis]);

  // AnimatePresence stays mounted inside the portal so the exit fade plays;
  // during SSR there is no document, and both sides render nothing.
  const portalTarget = typeof document === "undefined" ? null : document.body;

  return (
    <>
      {portalTarget &&
        createPortal(
          <AnimatePresence>
            {openAt !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: EASE }}
            className="fixed inset-0 z-[80]"
            role="dialog"
            aria-modal="true"
            aria-label={alt}
          >
            <div
              className="absolute inset-0 bg-wine-deep/95 backdrop-blur-md"
              onClick={close}
            />

            {/* Photo fills the whole screen; the controls float over it. */}
            <div className="absolute inset-0">
              <LightboxSlide
                key={openAt}
                src={images[openAt]}
                alt={images.length > 1 ? `${alt} — zdjęcie ${openAt + 1}` : alt}
                canSwipe={images.length > 1}
                onStep={step}
                onClose={close}
              />
            </div>

            {images.length > 1 && (
              <span className="pointer-events-none absolute inset-x-0 bottom-9 z-20 flex justify-center sm:bottom-5">
                <span className="rounded-full bg-wine-deep/50 px-3 py-1 font-sans text-[11px] uppercase tracking-[0.28em] text-cream/80 backdrop-blur-sm">
                  {openAt + 1} / {images.length}
                </span>
              </span>
            )}

            <button
              ref={closeRef}
              type="button"
              onClick={close}
              aria-label="Zamknij"
              className="absolute right-4 top-4 z-20 grid h-11 w-11 place-items-center rounded-full border border-cream/20 bg-wine-deep/50 text-cream/80 backdrop-blur-sm transition-colors duration-300 hover:border-gold hover:text-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold sm:right-8 sm:top-8"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                aria-hidden
              >
                <path d="M3 3l10 10M13 3L3 13" />
              </svg>
            </button>

            {images.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => step(-1)}
                  aria-label="Poprzednie zdjęcie"
                  className="absolute bottom-6 left-6 z-20 grid h-11 w-11 sm:bottom-auto sm:top-1/2 sm:-translate-y-1/2 place-items-center rounded-full border border-cream/20 bg-wine-deep/50 text-cream/80 backdrop-blur-sm transition-colors duration-300 hover:border-gold hover:text-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold"
                >
                  <svg width="18" height="12" viewBox="0 0 26 12" fill="none" aria-hidden>
                    <path d="M26 6H2M7 1L2 6l5 5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
                <button
                  type="button"
                  onClick={() => step(1)}
                  aria-label="Następne zdjęcie"
                  className="absolute bottom-6 right-6 z-20 grid h-11 w-11 sm:bottom-auto sm:top-1/2 sm:-translate-y-1/2 place-items-center rounded-full border border-cream/20 bg-wine-deep/50 text-cream/80 backdrop-blur-sm transition-colors duration-300 hover:border-gold hover:text-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold"
                >
                  <svg width="18" height="12" viewBox="0 0 26 12" fill="none" aria-hidden>
                    <path d="M0 6h24M19 1l5 5-5 5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
              </>
            )}
          </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </>
  );
}

const ZOOM = 2.5;
const MAX_ZOOM = 4;
// Released below this scale, the photo returns to its normal size and place.
const SNAP_BACK = 1.15;
const SPRING = { duration: 0.35, ease: EASE };

type Pt = { x: number; y: number };

/**
 * One photo inside the lightbox. Pinch with two fingers (or a trackpad) or
 * double tap to zoom; while zoomed one finger moves the photo around and
 * swiping to the next photo is off. Double tap again zooms back out. At normal
 * size a horizontal swipe pages, and a tap beside the photo closes the viewer.
 */
function LightboxSlide({
  src,
  alt,
  canSwipe,
  onStep,
  onClose,
}: {
  src: string;
  alt: string;
  canSwipe: boolean;
  onStep: (delta: number) => void;
  onClose: () => void;
}) {
  const boxRef = useRef<HTMLDivElement>(null);
  const scale = useMotionValue(1);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const [zoomed, setZoomed] = useState(false);
  const pointers = useRef(new Map<number, Pt>());
  const lastTap = useRef<{ t: number; p: Pt } | null>(null);
  const g = useRef({
    mode: "none" as "none" | "pan" | "pinch" | "swipe",
    start: { x: 0, y: 0 } as Pt,
    startX: 0,
    startY: 0,
    startScale: 1,
    startDist: 1,
    startMid: { x: 0, y: 0 } as Pt,
    moved: false,
    pinched: false,
  });

  const rect = () => boxRef.current!.getBoundingClientRect();
  const center = () => {
    const b = rect();
    return { x: b.left + b.width / 2, y: b.top + b.height / 2 };
  };
  // Size of the photo as drawn with object-contain (it rarely fills the box).
  const fitted = () => {
    const b = rect();
    const img = boxRef.current?.querySelector("img");
    const nw = img?.naturalWidth || b.width;
    const nh = img?.naturalHeight || b.height;
    const r = Math.min(b.width / nw, b.height / nh);
    return { b, w: nw * r, h: nh * r };
  };
  const limits = (s: number) => {
    const { b, w, h } = fitted();
    return {
      mx: Math.max(0, (w * s - b.width) / 2),
      my: Math.max(0, (h * s - b.height) / 2),
    };
  };
  const clamp = (v: number, m: number) => Math.max(-m, Math.min(m, v));

  // Animate to a resting state that keeps the photo inside the screen.
  const settle = (s: number, tx: number, ty: number) => {
    if (s < SNAP_BACK) {
      s = 1;
      tx = 0;
      ty = 0;
    }
    s = Math.min(s, MAX_ZOOM);
    const { mx, my } = limits(s);
    animate(scale, s, SPRING);
    animate(x, clamp(tx, mx), SPRING);
    animate(y, clamp(ty, my), SPRING);
    setZoomed(s > 1);
  };

  // Translation that keeps the point under `p` fixed while scaling s0 -> s.
  const anchor = (p: Pt, s: number, s0: number, t0: Pt) => {
    const c = center();
    return {
      x: p.x - c.x - (p.x - c.x - t0.x) * (s / s0),
      y: p.y - c.y - (p.y - c.y - t0.y) * (s / s0),
    };
  };

  const onDoubleTap = (p: Pt) => {
    if (scale.get() > 1) settle(1, 0, 0);
    else {
      const t = anchor(p, ZOOM, 1, { x: 0, y: 0 });
      settle(ZOOM, t.x, t.y);
    }
  };

  const beginSingle = (p: Pt) => {
    const st = g.current;
    st.mode = scale.get() > 1 ? "pan" : canSwipe ? "swipe" : "none";
    st.start = p;
    st.startX = x.get();
    st.startY = y.get();
  };

  const onPointerDown = (e: React.PointerEvent) => {
    try {
      (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    } catch {
      // pointer already gone; nothing to capture
    }
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const st = g.current;
    if (pointers.current.size === 1) {
      st.moved = false;
      st.pinched = false;
      beginSingle({ x: e.clientX, y: e.clientY });
    } else if (pointers.current.size === 2) {
      const [a, b] = [...pointers.current.values()];
      st.mode = "pinch";
      st.pinched = true;
      st.startDist = Math.hypot(a.x - b.x, a.y - b.y) || 1;
      st.startMid = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
      st.startScale = scale.get();
      st.startX = x.get();
      st.startY = y.get();
    }
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (!pointers.current.has(e.pointerId)) return;
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const st = g.current;
    if (st.mode === "pinch" && pointers.current.size >= 2) {
      const [a, b] = [...pointers.current.values()];
      const d = Math.hypot(a.x - b.x, a.y - b.y);
      const m = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
      const s = Math.max(0.85, Math.min(MAX_ZOOM * 1.15, (st.startScale * d) / st.startDist));
      const c = center();
      scale.set(s);
      x.set(m.x - c.x - (st.startMid.x - c.x - st.startX) * (s / st.startScale));
      y.set(m.y - c.y - (st.startMid.y - c.y - st.startY) * (s / st.startScale));
      st.moved = true;
      return;
    }
    const dx = e.clientX - st.start.x;
    const dy = e.clientY - st.start.y;
    if (Math.hypot(dx, dy) > 10) st.moved = true;
    if (st.mode === "pan") {
      x.set(st.startX + dx);
      y.set(st.startY + dy);
    } else if (st.mode === "swipe") {
      x.set(dx);
    }
  };

  const onPointerUp = (e: React.PointerEvent) => {
    if (!pointers.current.has(e.pointerId)) return;
    pointers.current.delete(e.pointerId);
    const st = g.current;
    const left = pointers.current.size;

    if (st.mode === "pinch") {
      if (left === 1) {
        // Pinched back to normal size (or smaller): snap home right away;
        // otherwise keep moving with the finger that stayed down.
        if (scale.get() < SNAP_BACK) {
          settle(1, 0, 0);
          st.mode = "none";
        } else {
          const [p] = [...pointers.current.values()];
          beginSingle(p);
        }
      } else if (left === 0) {
        settle(scale.get(), x.get(), y.get());
      }
      return;
    }
    if (left > 0) return;

    if (st.mode === "swipe") {
      const dx = x.get();
      if (dx < -60) onStep(1);
      else if (dx > 60) onStep(-1);
      else animate(x, 0, SPRING);
    } else {
      // Whatever gesture just ended, never leave the photo shrunk or adrift.
      settle(scale.get(), x.get(), y.get());
    }

    if (st.moved || st.pinched) {
      lastTap.current = null;
      return;
    }
    const p = { x: e.clientX, y: e.clientY };
    const outside = () => {
      const { w, h } = fitted();
      const c = center();
      return Math.abs(p.x - c.x) > w / 2 || Math.abs(p.y - c.y) > h / 2;
    };
    // Mouse: one click on the photo zooms in, the next click zooms back out;
    // a click beside the photo closes the viewer.
    if (e.pointerType === "mouse") {
      if (scale.get() === 1 && outside()) onClose();
      else onDoubleTap(p);
      return;
    }
    const now = Date.now();
    const prev = lastTap.current;
    if (prev && now - prev.t < 320 && Math.hypot(p.x - prev.p.x, p.y - prev.p.y) < 40) {
      lastTap.current = null;
      onDoubleTap(p);
      return;
    }
    lastTap.current = { t: now, p };
    // A tap beside the photo (not on it) closes, like the old backdrop.
    if (scale.get() === 1 && outside()) onClose();
  };

  // The mouse wheel zooms at the cursor; a trackpad pinch arrives as
  // ctrl + wheel. The listener must be non-passive to stop the browser from
  // scrolling or zooming the page instead.
  useEffect(() => {
    const el = boxRef.current;
    if (!el) return;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      // Pixels for a trackpad, lines or pages for some mice.
      const dy = e.deltaY * (e.deltaMode === 1 ? 33 : e.deltaMode === 2 ? 400 : 1);
      // A pinch gives small, frequent deltas; a wheel notch is ~100px and
      // should zoom about 25% per notch.
      const step = e.ctrlKey ? dy * 0.01 : Math.sign(dy) * Math.min(Math.abs(dy), 120) * 0.0022;
      const s0 = scale.get();
      const s = Math.max(1, Math.min(MAX_ZOOM, s0 * Math.exp(-step)));
      const t = anchor({ x: e.clientX, y: e.clientY }, s, s0, { x: x.get(), y: y.get() });
      scale.set(s);
      x.set(t.x);
      y.set(t.y);
      clearTimeout(timer);
      timer = setTimeout(() => settle(scale.get(), x.get(), y.get()), 150);
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      el.removeEventListener("wheel", onWheel);
      clearTimeout(timer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <motion.div
      ref={boxRef}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3, ease: EASE }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      className={`relative h-full w-full touch-none select-none overflow-hidden ${
        zoomed ? "cursor-grab active:cursor-grabbing" : "cursor-zoom-in"
      }`}
    >
      <motion.div style={{ scale, x, y }} className="relative h-full w-full">
        <Image
          src={src}
          alt={alt}
          fill
          sizes="100vw"
          quality={90}
          draggable={false}
          className="pointer-events-none select-none object-contain"
          priority
        />
      </motion.div>
    </motion.div>
  );
}
