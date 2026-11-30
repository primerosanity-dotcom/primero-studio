"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useReducedMotion } from "motion/react";
import { cn } from "@/lib/cn";

/**
 * The printed gift voucher as a card that turns over in 3D: front with the
 * logo, back with the fields and how to redeem it. Turns over once on its own
 * when it scrolls into view (so people notice there is a back), then on tap,
 * click or the button underneath.
 */
export function VoucherFlip({
  front,
  back,
  frontAlt,
  backAlt,
}: {
  front: string;
  back: string;
  frontAlt: string;
  backAlt: string;
}) {
  const [flipped, setFlipped] = useState(false);
  const touched = useRef(false);
  const box = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  // One demo turn: show the back, then the front again — unless the visitor
  // already played with the card.
  useEffect(() => {
    if (reduceMotion || !box.current) return;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        timers.push(
          setTimeout(() => !touched.current && setFlipped(true), 1400),
          setTimeout(() => !touched.current && setFlipped(false), 4600),
        );
      },
      { threshold: 0.6 },
    );
    io.observe(box.current);
    return () => {
      io.disconnect();
      timers.forEach(clearTimeout);
    };
  }, [reduceMotion]);

  const turn = () => {
    touched.current = true;
    setFlipped((f) => !f);
  };

  // Corner radius proportional to the card (16px on the 600px desktop card),
  // so a phone-sized card gets the same shape instead of oversized corners.
  // The clip-path on the inner layer keeps the corners clipped on mobile
  // Safari, which ignores overflow:hidden + border-radius on 3D-flipped faces.
  const face =
    "absolute inset-0 rounded-[2.66%/5.65%] [backface-visibility:hidden] [-webkit-backface-visibility:hidden]";
  const clip =
    "absolute inset-0 overflow-hidden rounded-[2.66%/5.65%] [clip-path:inset(0_round_2.66%_/_5.65%)] [transform:translateZ(0)]";

  return (
    <div ref={box}>
      <button
        type="button"
        onClick={turn}
        aria-label={flipped ? "Pokaż przód bonu" : "Pokaż tył bonu"}
        className="group block w-full cursor-pointer [perspective:1800px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
      >
        <div
          className={cn(
            "relative aspect-[1240/584] w-full transition-transform [transform-style:preserve-3d]",
            reduceMotion ? "duration-0" : "duration-[1100ms] ease-lux",
            !flipped && "group-hover:[transform:rotateY(-8deg)_rotateX(3deg)]",
          )}
          style={flipped ? { transform: "rotateY(180deg)" } : undefined}
        >
          <div
            className={cn(
              face,
              "shadow-[0_30px_80px_-30px_rgba(0,0,0,0.85)]",
            )}
          >
            <div className={clip}>
              <Image
                src={front}
                alt={frontAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover"
              />
              {/* Light sweep across the foil-like front. */}
              <span
                aria-hidden
                className="media-sheen pointer-events-none absolute inset-0 opacity-60"
              />
            </div>
          </div>
          <div
            className={cn(
              face,
              "[transform:rotateY(180deg)] shadow-[0_30px_80px_-30px_rgba(0,0,0,0.85)]",
            )}
          >
            <div className={clip}>
              <Image
                src={back}
                alt={backAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </button>

      <button
        type="button"
        onClick={turn}
        className="mx-auto mt-5 flex items-center gap-3 font-sans text-[0.66rem] font-medium uppercase tracking-[0.24em] text-cream/50 transition-colors duration-300 hover:text-champagne"
      >
        <svg
          viewBox="0 0 24 24"
          className={cn(
            "h-4 w-4 transition-transform duration-700 ease-lux",
            flipped && "rotate-180",
          )}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden
        >
          <path d="M20 12a8 8 0 0 1-14.3 4.9M4 12a8 8 0 0 1 14.3-4.9" />
          <path d="M18.5 3v4.2h-4.2M5.5 21v-4.2h4.2" />
        </svg>
        {flipped ? "Pokaż przód" : "Obróć bon"}
      </button>
    </div>
  );
}
