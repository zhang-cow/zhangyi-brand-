"use client";

import { VideoCard } from "./VideoCard";
import type { VideoAsset } from "@/types/content";

/**
 * Trip.com AI 视频 2x2 网格 — 点击原位播放，不弹窗。
 */
export function VideoGrid({ videos }: { videos: VideoAsset[] }) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6">
      {videos.map((video, i) => (
        <VideoCard key={i} video={video} />
      ))}
    </div>
  );
}
