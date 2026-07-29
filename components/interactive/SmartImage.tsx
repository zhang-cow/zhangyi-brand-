"use client";

import Image from "next/image";
import { useState } from "react";
import { Placeholder } from "@/components/core/Placeholder";

/**
 * next/image that gracefully degrades to a labeled placeholder if the file
 * is missing — so the layout holds before real assets are dropped in.
 */
export function SmartImage({
  src,
  alt,
  aspect = "aspect-video",
  priority = false,
  sizes = "100vw",
  className = "",
  placeholderLabel,
}: {
  src: string;
  alt: string;
  aspect?: string;
  priority?: boolean;
  sizes?: string;
  className?: string;
  placeholderLabel?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <Placeholder
        aspect={aspect}
        label={placeholderLabel ?? `${alt}（放入 ${src}）`}
      />
    );
  }

  return (
    <div className={`relative ${aspect} w-full overflow-hidden rounded-image bg-divider`}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        onError={() => setFailed(true)}
        className={`object-cover ${className}`}
      />
    </div>
  );
}
