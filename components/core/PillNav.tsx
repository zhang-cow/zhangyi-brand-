"use client";

import { useEffect, useState } from "react";
import { getNav, localeConfig, type Locale } from "@/content/i18n";

export function PillNav({ locale = "zh" }: { locale?: Locale }) {
  const [scrolled, setScrolled] = useState(false);
  const { links } = getNav(locale);
  const other: Locale = locale === "zh" ? "en" : "zh";

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 flex justify-center py-4 transition-all duration-300 ${
        scrolled ? "bg-white/80 backdrop-blur-xl shadow-glass" : "bg-transparent"
      }`}
    >
      <ul className="flex items-center gap-5 px-6 py-3 bg-white/65 backdrop-blur-xl border border-white/50 rounded-pill shadow-subtle sm:gap-8 sm:px-8">
        {links.map((link) => (
          <li key={link.href}>
            <a
              href={link.href}
              className="text-caption text-ink hover:text-green-primary transition-colors duration-200 font-medium"
            >
              {link.label}
            </a>
          </li>
        ))}

        {/* Language switch — plain link to the other locale's route */}
        <li className="flex items-center gap-3 border-l border-ink/10 pl-4 sm:pl-5">
          <a
            href={localeConfig[other].href}
            hrefLang={localeConfig[other].htmlLang}
            aria-label={`Switch to ${localeConfig[other].label}`}
            className="flex items-center gap-1.5 rounded-pill px-2.5 py-1 text-caption font-semibold text-green-primary transition-colors duration-200 hover:bg-green-primary/10"
          >
            <svg
              className="h-3.5 w-3.5"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              viewBox="0 0 24 24"
              aria-hidden
            >
              <circle cx="12" cy="12" r="9" />
              <path d="M3.6 9h16.8M3.6 15h16.8" />
              <path d="M12 3a15 15 0 0 1 0 18a15 15 0 0 1 0-18" />
            </svg>
            {localeConfig[other].switchTo}
          </a>
        </li>
      </ul>
    </nav>
  );
}
