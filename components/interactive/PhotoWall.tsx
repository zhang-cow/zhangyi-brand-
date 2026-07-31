import { SmartImage } from "@/components/core/SmartImage";
import type { ImageAsset } from "@/types/content";

/**
 * 三张竖图的错落照片墙：
 * - 中间一张下沉，两侧轻微反向倾斜，像随手摆放的照片
 * - hover 时扶正并抬起，露出完整画面
 * 静态类名写死，避免 Tailwind 动态类名被摇掉。
 */
const LAYOUT = [
  "lg:-rotate-2 lg:mt-0",
  "lg:rotate-1 lg:mt-10",
  "lg:rotate-2 lg:mt-2",
];

export function PhotoWall({ images }: { images: ImageAsset[] }) {
  return (
    <div className="flex w-full items-start gap-3 py-2 lg:gap-4 lg:py-6">
      {images.slice(0, 3).map((img, i) => (
        <div
          key={i}
          className={`group relative flex-1 transition-transform duration-500 ease-out-soft hover:z-10 lg:hover:-translate-y-3 lg:hover:rotate-0 ${LAYOUT[i]}`}
        >
          <SmartImage
            src={img.src}
            alt={img.alt}
            aspect="aspect-[3/4]"
            className="rounded-image border-4 border-white shadow-subtle transition-shadow duration-500 group-hover:shadow-glass"
          />
        </div>
      ))}
    </div>
  );
}
