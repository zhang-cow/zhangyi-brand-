"use client";

import { useState } from "react";
import type { GalleryItem } from "@/types/content";
import { SmartImage } from "./SmartImage";
import { ImageLightbox } from "./ImageLightbox";

/**
 * Chapter 04 — journey gallery. Equal visual weight; no photo dominates.
 * Optional short caption fades in on hover. Click enlarges. Not tourism.
 */
export function Gallery({ items }: { items: GalleryItem[] }) {
  const [active, setActive] = useState<GalleryItem | null>(null);

  return (
    <>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
        {items.map((item, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setActive(item)}
            aria-label={`放大 ${item.alt}`}
            className="group relative block overflow-hidden rounded-image"
          >
            <div className="transition-transform duration-500 ease-out-soft group-hover:scale-[1.02]">
              <SmartImage
                src={item.src}
                alt={item.alt}
                aspect="aspect-[4/5]"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                placeholderLabel={`${item.title}（放入 ${item.src}）`}
              />
            </div>
            {item.caption && (
              <span className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/50 to-transparent p-4 text-left text-caption text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                {item.caption}
              </span>
            )}
          </button>
        ))}
      </div>
      <ImageLightbox
        image={active ? { src: active.src, alt: active.alt } : null}
        onClose={() => setActive(null)}
      />
    </>
  );
}
