"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { GalleryItem } from "@/types/content";
import { SmartImage } from "./SmartImage";
import { ImageLightbox } from "./ImageLightbox";

const INTERVAL = 2200; // ms between auto-advances

/**
 * Chapter 04 — auto-advancing photo carousel. Cross-fades between images,
 * with a small caption below ("第一次潜水" …). Pauses on hover; respects
 * prefers-reduced-motion. Click opens the current photo larger. Dots to jump.
 */
export function JourneyCarousel({ items }: { items: GalleryItem[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [lightbox, setLightbox] = useState<GalleryItem | null>(null);
  const reduceRef = useRef(false);

  useEffect(() => {
    reduceRef.current = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
  }, []);

  const next = useCallback(
    () => setIndex((i) => (i + 1) % items.length),
    [items.length]
  );

  useEffect(() => {
    if (paused || reduceRef.current || items.length <= 1) return;
    const id = setInterval(next, INTERVAL);
    return () => clearInterval(id);
  }, [paused, next, items.length]);

  const current = items[index];

  return (
    <div>
      <div
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        className="relative"
      >
        {/* Stacked images, cross-fade */}
        <button
          type="button"
          onClick={() => setLightbox(current)}
          aria-label={`放大 ${current.alt}`}
          className="group relative block w-full overflow-hidden rounded-image"
        >
          <div className="relative aspect-[4/3] w-full bg-divider">
            {items.map((item, i) => (
              <div
                key={i}
                aria-hidden={i !== index}
                className={`absolute inset-0 transition-opacity duration-700 ease-out-soft ${
                  i === index ? "opacity-100" : "opacity-0"
                }`}
              >
                <SmartImage
                  src={item.src}
                  alt={item.alt}
                  aspect="aspect-[4/3]"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  priority={i === 0}
                />
              </div>
            ))}
          </div>
        </button>

        {/* Dots */}
        <div className="mt-5 flex items-center gap-2">
          {items.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`第 ${i + 1} 张`}
              aria-current={i === index}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === index ? "w-6 bg-ink" : "w-1.5 bg-line hover:bg-muted"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Caption below */}
      <p className="mt-4 text-caption text-muted">{current.caption}</p>

      <ImageLightbox
        image={lightbox ? { src: lightbox.src, alt: lightbox.alt } : null}
        onClose={() => setLightbox(null)}
      />
    </div>
  );
}
