import type { Metadata, Viewport } from "next";
import "../globals.css";
import { fontVars } from "../fonts";
import { SmoothScroll } from "@/components/core/SmoothScroll";

export const metadata: Metadata = {
  title: "Zhang Yi — Turning the unfamiliar into value",
  description:
    "Portfolio of Zhang Yi — English major at Hunan University, with internships in AIGC advertising, brand marketing and cross-border e-commerce.",
  alternates: {
    canonical: "/en/",
    languages: { "en": "/en/", "zh-CN": "/" },
  },
  openGraph: {
    title: "Zhang Yi — Turning the unfamiliar into value",
    description:
      "English major at Hunan University, with internships in AIGC advertising, brand marketing and cross-border e-commerce.",
    type: "website",
    locale: "en_US",
  },
};

export const viewport: Viewport = {
  themeColor: "#FFFFFF",
  width: "device-width",
  initialScale: 1,
};

export default function EnLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={fontVars}>
      <body className="font-sans antialiased">
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
