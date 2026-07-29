"use client";

import { useState } from "react";
import type { VideoAsset } from "@/types/content";
import { VideoCard } from "./VideoCard";
import { VideoModal } from "./VideoModal";

/**
 * Chapter 03 — Trip.com AI videos in a 2x2 grid, equal weight.
 * Hover to autoplay (muted), click to enlarge in a modal.
 */
export function VideoGrid({ videos }: { videos: VideoAsset[] }) {
  const [active, setActive] = useState<VideoAsset | null>(null);

  return (
    <>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6">
        {videos.map((video, i) => (
          <VideoCard key={i} video={video} onOpen={setActive} />
        ))}
      </div>
      <VideoModal video={active} onClose={() => setActive(null)} />
    </>
  );
}
