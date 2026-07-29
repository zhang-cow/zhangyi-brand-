"use client";

import { useRef, useState } from "react";
import { Play } from "lucide-react";
import type { VideoAsset } from "@/types/content";
import { Placeholder } from "@/components/core/Placeholder";

/**
 * One video tile in the 2x2 grid.
 * - Hover: autoplay, muted, no controls.
 * - Leave: pause + reset to poster.
 * - Click: open the modal (handled by parent via onOpen).
 * Gentle scale (1.02) on hover. No player chrome.
 */
export function VideoCard({
  video,
  onOpen,
}: {
  video: VideoAsset;
  onOpen: (video: VideoAsset) => void;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [failed, setFailed] = useState(false);

  const handleEnter = () => {
    const v = ref.current;
    if (v) {
      v.muted = true;
      v.play().catch(() => {});
    }
  };
  const handleLeave = () => {
    const v = ref.current;
    if (v) {
      v.pause();
      v.currentTime = 0;
    }
  };

  if (failed) {
    return <Placeholder label={`${video.alt}（放入 ${video.src}）`} />;
  }

  return (
    <button
      type="button"
      onClick={() => onOpen(video)}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      onFocus={handleEnter}
      onBlur={handleLeave}
      aria-label={`播放 ${video.alt}`}
      className="group relative block aspect-video w-full overflow-hidden rounded-image bg-divider"
    >
      <video
        ref={ref}
        src={video.src}
        poster={video.poster}
        muted
        playsInline
        preload="metadata"
        onError={() => setFailed(true)}
        className="h-full w-full object-cover transition-transform duration-500 ease-out-soft group-hover:scale-[1.02]"
      />
      <span className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/90 opacity-100 shadow-subtle transition-opacity duration-300 group-hover:opacity-0">
          <Play className="ml-0.5 h-5 w-5 text-ink" fill="currentColor" />
        </span>
      </span>
    </button>
  );
}
