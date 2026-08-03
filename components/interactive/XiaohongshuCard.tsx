"use client";

import { ArrowUpRight } from "lucide-react";
import type { XiaohongshuProfile } from "@/types/content";
import { SmartImage } from "./SmartImage";

/**
 * Chapter 03 — Xiaohongshu. The homepage screenshot carries the nickname and
 * numbers, so it's shown as a clean image card. Clicking opens the homepage.
 */
export function XiaohongshuCard({
  profile,
  label = "小红书 · 主页",
}: {
  profile: XiaohongshuProfile;
  label?: string;
}) {
  const ready = Boolean(profile.url);

  const inner = (
    <>
      <div className="overflow-hidden rounded-image border border-line">
        <div className="transition-transform duration-500 ease-out-soft group-hover:scale-[1.02]">
          <SmartImage
            src={profile.avatar}
            alt={profile.nickname || "小红书主页"}
            aspect="aspect-[1170/562]"
            sizes="(max-width: 768px) 100vw, 560px"
            placeholderLabel="小红书主页截图"
          />
        </div>
      </div>
      <div className="mt-5 flex items-start justify-between gap-4">
        <div>
          <p className="text-small text-muted">{label}</p>
          {profile.intro && (
            <p className="mt-1 text-caption text-muted">{profile.intro}</p>
          )}
        </div>
        <ArrowUpRight className="mt-1 h-6 w-6 shrink-0 text-muted transition-colors group-hover:text-ink" />
      </div>
    </>
  );

  if (!ready) {
    return <div className="group block w-full max-w-xl">{inner}</div>;
  }

  return (
    <a
      href={profile.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group block w-full max-w-xl"
    >
      {inner}
    </a>
  );
}
