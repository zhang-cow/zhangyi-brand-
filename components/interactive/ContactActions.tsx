"use client";

import { useEffect, useState } from "react";
import { Mail, Phone, Check } from "lucide-react";
import type { ContactInfo } from "@/types/content";

/**
 * Chapter 05 — three contact actions.
 * Resume: open/download PDF. Email: mailto. Phone: copy on desktop, tap-to-call
 * on mobile (detected by pointer type).
 */
export function ContactActions({ contact }: { contact: ContactInfo }) {
  const [isMobile, setIsMobile] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setIsMobile(window.matchMedia("(pointer: coarse)").matches);
  }, []);

  const copyPhone = async () => {
    try {
      await navigator.clipboard.writeText(contact.phone);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard unavailable — no-op */
    }
  };

  const base =
    "inline-flex items-center gap-2.5 rounded-full px-6 py-3 text-caption transition-opacity";
  const primary = `${base} bg-ink text-white hover:opacity-95`;
  const secondary = `${base} border border-ink text-ink hover:opacity-95`;

  return (
    <div className="flex flex-wrap items-center justify-center gap-4">
      {contact.email && (
        <a href={`mailto:${contact.email}`} className={primary}>
          <Mail className="h-4 w-4" />
          {contact.email}
        </a>
      )}

      {contact.phone &&
        (isMobile ? (
          <a href={`tel:${contact.phone}`} className={secondary}>
            <Phone className="h-4 w-4" />
            {contact.phone}
          </a>
        ) : (
          <button type="button" onClick={copyPhone} className={secondary}>
            {copied ? (
              <>
                <Check className="h-4 w-4" />
                已复制号码
              </>
            ) : (
              <>
                <Phone className="h-4 w-4" />
                {contact.phone}
              </>
            )}
          </button>
        ))}
    </div>
  );
}
