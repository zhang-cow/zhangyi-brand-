"use client";

import { useEffect } from "react";
import Image from "next/image";
import { X } from "lucide-react";
import type { ImageAsset } from "@/types/content";

/**
 * Simple image lightbox. Backdrop / X / Escape to close. Locks scroll.
 * Deliberately plain — no complex popup UI.
 */
export function ImageLightbox({
  image,
  onClose,
}: {
  image: ImageAsset | null;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!image) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [image, onClose]);

  if (!image) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={image.alt}
      onClick={onClose}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-6 animate-fade-in"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="关闭"
        className="absolute right-6 top-6 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
      >
        <X className="h-5 w-5" />
      </button>
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[85vh] w-full max-w-3xl"
      >
        <Image
          src={image.src}
          alt={image.alt}
          width={1200}
          height={1600}
          className="h-auto max-h-[85vh] w-full rounded-image object-contain"
        />
      </div>
    </div>
  );
}
