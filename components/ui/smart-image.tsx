"use client";

import Image, { type ImageLoader, type ImageProps } from "next/image";

/**
 * Photos from Sanity are resized by Sanity's own image CDN instead of the
 * Vercel image optimizer (whose monthly quota on this plan runs out and then
 * answers 402, leaving broken images). Local /public images keep the default
 * Next.js loader.
 */
export const sanityLoader: ImageLoader = ({ src, width, quality }) => {
  const url = new URL(src);
  url.searchParams.set("w", String(width));
  url.searchParams.set("q", String(quality || 75));
  url.searchParams.set("fit", "max");
  url.searchParams.set("auto", "format");
  return url.href;
};

export const isSanity = (src: ImageProps["src"]) =>
  typeof src === "string" && src.startsWith("https://cdn.sanity.io/");

export default function SmartImage(props: ImageProps) {
  return isSanity(props.src) ? (
    <Image {...props} loader={sanityLoader} />
  ) : (
    <Image {...props} />
  );
}
