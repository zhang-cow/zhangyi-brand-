import { ReactNode } from "react";

/**
 * Full-viewport section, min-h-screen (grows with content). Generous vertical
 * rhythm. Pure white background — no gradients, textures, or images.
 */
export function Section({
  id,
  children,
  className = "",
  center = false,
}: {
  id?: string;
  children: ReactNode;
  className?: string;
  /** vertically center content (used by the quiet, text-only screens) */
  center?: boolean;
}) {
  return (
    <section
      id={id}
      className={`relative flex min-h-screen w-full flex-col py-24 ${
        center ? "justify-center" : ""
      } ${className}`}
    >
      {children}
    </section>
  );
}
