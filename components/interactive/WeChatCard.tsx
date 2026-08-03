"use client";

import { ArrowUpRight } from "lucide-react";
import type { WeChatArticle } from "@/types/content";
import { SmartImage } from "./SmartImage";

/**
 * Chapter 02 — single WeChat article as a clean card.
 * Cover + title, clicking opens the original article in a new tab.
 * No preview popup, no embedded browser.
 */
export function WeChatCard({
  article,
  label = "微信公众号 · 阅读原文",
}: {
  article: WeChatArticle;
  label?: string;
}) {
  const ready = Boolean(article.url);

  const inner = (
    <>
      <div className="overflow-hidden rounded-image border border-line">
        <div className="transition-transform duration-500 ease-out-soft group-hover:scale-[1.02]">
          <SmartImage
            src={article.cover}
            alt={article.title || "图书馆新媒体作品"}
            aspect="aspect-[718/428]"
            sizes="(max-width: 768px) 100vw, 640px"
            placeholderLabel="公众号封面（放入 /assets/wechat/cover.jpg）"
          />
        </div>
      </div>
      <div className="mt-5 flex items-center justify-between gap-4">
        <p className="text-small text-muted">{label}</p>
        <ArrowUpRight className="h-6 w-6 shrink-0 text-muted transition-colors group-hover:text-ink" />
      </div>
      {article.title && (
        <h3 className="mt-2 text-h3 text-ink">{article.title}</h3>
      )}
    </>
  );

  if (!ready) {
    return (
      <div className="group block w-full max-w-2xl">
        {inner}
        <p className="mt-3 text-small text-muted">（等待文章链接）</p>
      </div>
    );
  }

  return (
    <a
      href={article.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group block w-full max-w-2xl"
    >
      {inner}
    </a>
  );
}
