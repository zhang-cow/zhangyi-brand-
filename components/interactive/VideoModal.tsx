"use client";

import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import type { VideoAsset } from "@/types/content";

/**
 * Enlarged video preview. Opens on click; plays with controls + sound available.
 * Closes on backdrop click, X button, or Escape. Locks body scroll while open.
 */
export function VideoModal({
  video,
  onClose,
}: {
  video: VideoAsset | null;
  onClose: () => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!video) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [video, onClose]);

  if (!video) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={video.alt}
      onClick={onClose}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-6 animate-fade-in"
    >
      <button
        ref={closeRef}
        type="button"
        onClick={onClose}
        aria-label="关闭"
        className="absolute right-6 top-6 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
      >
        <X className="h-5 w-5" />
      </button>
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-4xl overflow-hidden rounded-image"
      >
        <video
          src={video.src}
          poster={video.poster}
          controls
          autoPlay
          playsInline
          className="h-auto max-h-[80vh] w-full bg-black"
        />
      </div>
    </div>
  );
}
