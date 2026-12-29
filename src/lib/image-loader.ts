"use client";

type Args = { src: string; width: number; quality?: number };

/**
 * "cf:<image-id>" is served by Cloudflare Images (flexible variants must be on).
 * Anything else is a file in /public and is served as it is.
 */
export default function imageLoader({ src, width, quality }: Args) {
  if (src.startsWith("cf:")) {
    const hash = process.env.NEXT_PUBLIC_CF_IMAGES_HASH;
    return `https://imagedelivery.net/${hash}/${src.slice(3)}/w=${width},q=${quality ?? 75},fit=scale-down`;
  }
  if (src.startsWith("https://images.unsplash.com/")) {
    return `${src}?auto=format&fit=crop&w=${width}&q=${quality ?? 75}`;
  }
  return `${src}?w=${width}`;
}
