"use client";

import { useState } from "react";
import type { ImageAsset } from "@/types/content";
import { SmartImage } from "./SmartImage";
import { ImageLightbox } from "./ImageLightbox";

/**
 * Trip banners — all ~6.4:1 wide ad strips. Full-width vertical stack so each
 * reads at its native shape (as it would in a real ad slot). No carousel,
 * no slider, no autoplay. Click a banner to view it larger. Gentle hover scale.
 */
export function BannerGrid({ banners }: { banners: ImageAsset[] }) {
  const [active, setActive] = useState<ImageAsset | null>(null);

  return (
    <>
      <div className="mx-auto flex max-w-3xl flex-col gap-4 sm:gap-5">
        {banners.map((banner, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setActive(banner)}
            aria-label={`放大 ${banner.alt}`}
            className="group block overflow-hidden rounded-card border border-line"
          >
            <div className="transition-transform duration-500 ease-out-soft group-hover:scale-[1.01]">
              <SmartImage
                src={banner.src}
                alt={banner.alt}
                aspect="aspect-[32/5]"
                sizes="(max-width: 768px) 100vw, 768px"
              />
            </div>
          </button>
        ))}
      </div>
      <ImageLightbox image={active} onClose={() => setActive(null)} />
    </>
  );
}
