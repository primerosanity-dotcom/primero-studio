import Image from "@/components/ui/smart-image";
import { cn } from "@/lib/cn";
import { ZoomOpen } from "@/components/ui/zoom-open";

/**
 * A drop-in image slot. Leave `src` empty to show a styled placeholder
 * (a glossy dark car-panel abstraction). To use a real photo, drop the file
 * in /public/images and pass e.g. src="/images/hero.jpg".
 * With `zoom`, a real photo opens full-screen on click (gallery viewer);
 * `zoomImages` lets the viewer page on to more photos after it.
 */
export function MediaSlot({
  src,
  alt = "",
  caption,
  priority,
  sizes = "(max-width: 1024px) 100vw, 45vw",
  className,
  vignette = true,
  tone = "dark",
  zoom,
  zoomImages,
}: {
  src?: string;
  alt?: string;
  caption?: string;
  priority?: boolean;
  sizes?: string;
  className?: string;
  vignette?: boolean;
  tone?: "dark" | "light";
  zoom?: boolean;
  zoomImages?: string[];
}) {
  const light = tone === "light";
  const zoomable = Boolean(zoom && src);
  const slot = (
    <div
      className={cn(
        "overflow-hidden",
        light ? "bg-cream-soft" : "bg-wine-deep",
        zoomable ? "absolute inset-0" : cn("relative", className),
      )}
    >
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes={sizes}
          className={cn(
            "object-cover",
            zoomable &&
              "transition-transform duration-700 ease-lux group-hover:scale-[1.03]",
          )}
        />
      ) : (
        <div
          aria-hidden
          className={cn(
            "absolute inset-0",
            light ? "media-placeholder-light" : "media-placeholder",
          )}
        />
      )}

      {/* moving specular light — only on the placeholder, never real photos */}
      {!src && (
        <div aria-hidden className="media-sheen pointer-events-none absolute inset-0" />
      )}

      {vignette && (
        <div
          aria-hidden
          className={cn(
            "pointer-events-none absolute inset-0",
            light
              ? "bg-gradient-to-t from-cream/40 via-transparent to-transparent"
              : "bg-gradient-to-t from-wine-deep/70 via-transparent to-transparent",
          )}
        />
      )}

      {caption && (
        <span
          className={cn(
            "absolute bottom-5 left-5 z-10 font-sans text-[10px] uppercase tracking-[0.3em]",
            light ? "text-ink/50" : "text-cream/60",
          )}
        >
          {caption}
        </span>
      )}
    </div>
  );

  if (!zoomable || !src) return slot;
  return (
    <ZoomOpen
      images={[src, ...(zoomImages ?? []).filter((s) => s !== src)]}
      alt={alt}
      className={className}
    >
      {slot}
    </ZoomOpen>
  );
}
