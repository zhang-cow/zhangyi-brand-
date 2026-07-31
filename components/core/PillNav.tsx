"use client";

import { useEffect, useState } from "react";

const links = [
  { label: "关于", href: "#hero" },
  { label: "教育", href: "#education" },
  { label: "经历", href: "#experience" },
  { label: "作品", href: "#works" },
  { label: "技能", href: "#skills" },
  { label: "联系", href: "#contact" },
];

export function PillNav() {
  const [scrolled, setScrolled] = useState(false);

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
      <ul className="flex items-center gap-8 px-8 py-3 bg-white/65 backdrop-blur-xl border border-white/50 rounded-pill shadow-subtle">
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
      </ul>
    </nav>
  );
}
