"use client";

import { useState } from "react";
import type { VideoAsset } from "@/types/content";
import { SmartImage } from "@/components/core/SmartImage";

/**
 * 原位播放视频卡片：点击后在原位置直接播放，不弹窗
 */
export function VideoCard({ video }: { video: VideoAsset }) {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-image bg-divider">
      {!playing ? (
        <>
          {/* 封面 + 播放按钮 */}
          <SmartImage
            src={video.poster || ""}
            alt={video.alt}
            className="absolute inset-0 w-full h-full object-cover"
          />
          <button
            onClick={() => setPlaying(true)}
            className="absolute inset-0 flex items-center justify-center group"
          >
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white/90 shadow-subtle transition-all duration-300 group-hover:bg-white group-hover:scale-110">
              <svg
                className="ml-1 h-6 w-6 text-green-primary"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M8 5v14l11-7z" />
              </svg>
            </span>
          </button>
        </>
      ) : (
        <video
          src={video.src}
          controls
          autoPlay
          className="absolute inset-0 w-full h-full object-cover"
        />
      )}
    </div>
  );
}
