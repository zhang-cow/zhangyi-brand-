import { ReactNode } from "react";

/**
 * Page container. Enforces max-width 1440 and the responsive side padding
 * from the design system (Desktop 120 / Laptop 80 / Tablet 48 / Mobile 24).
 */
export function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`mx-auto w-full max-w-page px-6 md:px-12 lg:px-20 xl:px-[120px] ${className}`}
    >
      {children}
    </div>
  );
}
