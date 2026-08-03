"use client";

import { useState } from "react";
import { Container } from "@/components/core/Container";
import { Section } from "@/components/core/Section";
import { FadeIn } from "@/components/core/FadeIn";
import { Sheep } from "@/components/core/Sheep";
import { contactInfo } from "@/content/content";
import { getCopy, type Locale } from "@/content/i18n";

export function Contact({ locale = "zh" }: { locale?: Locale }) {
  const { contact } = getCopy(locale);
  const [copied, setCopied] = useState<string | null>(null);

  const handleCopy = async (text: string, label: string) => {
    await navigator.clipboard.writeText(text);
    setCopied(label);
    setTimeout(() => setCopied(null), 1600);
  };

  const items = [
    { icon: "✉", label: contact.emailLabel, value: contactInfo.email },
    { icon: "☎", label: contact.phoneLabel, value: contactInfo.phone },
    { icon: "❁", label: contact.wechatLabel, value: contactInfo.wechat },
  ];

  return (
    <Section id="contact">
      <Container>
        <FadeIn>
          <div className="relative mx-auto max-w-3xl overflow-hidden rounded-card-lg shadow-glass">
            {/* 草原背景 */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#EAF7F0] via-[#DCF1E4] to-[#BFE6C9]" />

            {/* 远处山丘 */}
            <svg
              className="absolute bottom-0 left-0 w-full"
              viewBox="0 0 800 220"
              preserveAspectRatio="none"
              aria-hidden
            >
              <path
                d="M0 150 Q200 90 400 130 T800 110 V220 H0 Z"
                fill="#A6DCB4"
                opacity="0.7"
              />
              <path
                d="M0 180 Q250 130 500 165 T800 150 V220 H0 Z"
                fill="#8FD3A2"
                opacity="0.8"
              />
              <path
                d="M0 205 Q300 175 600 195 T800 185 V220 H0 Z"
                fill="#7AC790"
              />
            </svg>

            {/* 像云一样的白羊 */}
            <Sheep className="absolute left-[8%] top-[22%] w-16 opacity-95" />
            <Sheep className="absolute right-[12%] top-[16%] w-20 opacity-90" />
            <Sheep className="absolute left-[28%] top-[40%] w-12 opacity-85" />
            <Sheep className="absolute right-[26%] bottom-[26%] w-14 opacity-90" />

            {/* 太阳 */}
            <div className="absolute right-8 top-8 h-14 w-14 rounded-full bg-white/70 blur-[1px]" />

            {/* 内容 */}
            <div className="relative px-8 py-16 sm:px-12 sm:py-20 text-center">
              <div className="space-y-2 mb-10">
                {contact.ending.map((line, i) => (
                  <p
                    key={i}
                    className="text-h3 font-serif text-green-dark drop-shadow-sm"
                  >
                    {line}
                  </p>
                ))}
              </div>

              <div className="mx-auto max-w-md space-y-3">
                {items.map((item) => (
                  <button
                    key={item.label}
                    onClick={() => handleCopy(item.value, item.label)}
                    className="group flex w-full items-center justify-between rounded-pill bg-white/75 px-6 py-4 backdrop-blur-sm border border-white/80 shadow-subtle transition-all hover:bg-white hover:-translate-y-0.5"
                  >
                    <span className="flex items-center gap-3 text-body font-medium text-green-dark">
                      <span className="text-green-primary">{item.icon}</span>
                      {item.label}
                    </span>
                    <span className="text-caption text-muted group-hover:text-green-primary">
                      {copied === item.label ? contact.copiedLabel : item.value}
                    </span>
                  </button>
                ))}
              </div>

              <p className="mt-10 text-caption text-green-dark/60">
                {contact.copyHint}
              </p>

              {/* 简历下载 */}
              <a
                href={contact.resumeFile}
                download={contact.resumeFileName}
                className="mt-6 inline-flex items-center gap-2 rounded-pill bg-green-primary px-6 py-3 text-body font-semibold text-white shadow-subtle transition-all hover:bg-green-primary/90 hover:-translate-y-0.5"
              >
                <svg
                  className="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
                {contact.resumeButton}
              </a>
            </div>
          </div>

          <p className="mt-8 text-center text-caption text-muted">
            {contact.copyright}
          </p>
        </FadeIn>
      </Container>
    </Section>
  );
}

