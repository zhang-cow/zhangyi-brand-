"use client";

import Image from "next/image";
import { useState } from "react";
import { Placeholder } from "@/components/core/Placeholder";

/**
 * 图片组件，支持两种模式：
 * - 默认：固定 aspect + object-cover（用于统一卡面）
 * - natural：保留原始比例，图片完整不裁剪（用于校园照/banner/人像）
 * 文件缺失时优雅降级为占位符。
 */
export function SmartImage({
  src,
  alt,
  aspect = "aspect-video",
  fit = "cover",
  natural = false,
  focus,
  priority = false,
  sizes = "100vw",
  className = "",
  placeholderLabel,
}: {
  src: string;
  alt: string;
  aspect?: string;
  fit?: "cover" | "contain";
  natural?: boolean;
  /** CSS object-position，用于控制裁剪焦点（如 "center 22%" 露出人像） */
  focus?: string;
  priority?: boolean;
  sizes?: string;
  className?: string;
  placeholderLabel?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <Placeholder
        aspect={natural ? "aspect-[3/4]" : aspect}
        label={placeholderLabel ?? `${alt}（放入 ${src}）`}
      />
    );
  }

  // 自然比例模式：普通 img，图片完整显示不裁剪
  if (natural) {
    // eslint-disable-next-line @next/next/no-img-element
    return (
      <img
        src={src}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        onError={() => setFailed(true)}
        className={`block w-full h-auto ${className}`}
      />
    );
  }

  return (
    <div
      className={`relative ${aspect} w-full overflow-hidden rounded-image bg-divider`}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        onError={() => setFailed(true)}
        style={focus ? { objectPosition: focus } : undefined}
        className={`object-${fit} ${className}`}
      />
    </div>
  );
}
