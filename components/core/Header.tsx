"use client";

import { useEffect, useState } from "react";
import { nav } from "@/content/site";

/**
 * Fixed, minimal header. 72px. Translucent white, backdrop-blur after scroll.
 * No shadow. Logo (张怡) left, nav right.
 */
export function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 h-18 transition-colors duration-300 ${
        scrolled
          ? "border-b border-line bg-white/70 backdrop-blur-md"
          : "bg-white/0"
      }`}
    >
      <div className="mx-auto flex h-full max-w-page items-center justify-between px-6 md:px-12 lg:px-20 xl:px-[120px]">
        <a href="#hero" className="text-lg font-bold tracking-tight text-ink">
          {nav.logo}
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {nav.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-caption text-muted transition-colors hover:text-ink"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
