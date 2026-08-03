import type { Metadata, Viewport } from "next";
import "../globals.css";
import { fontVars } from "../fonts";
import { SmoothScroll } from "@/components/core/SmoothScroll";

export const metadata: Metadata = {
  title: "张怡 — 走进未知，创造价值",
  description: "Turning the unfamiliar into value. 张怡的个人品牌网站。",
  alternates: {
    canonical: "/",
    languages: { "en": "/en/", "zh-CN": "/" },
  },
  openGraph: {
    title: "张怡 — 走进未知，创造价值",
    description: "Turning the unfamiliar into value.",
    type: "website",
    locale: "zh_CN",
  },
};

export const viewport: Viewport = {
  themeColor: "#FFFFFF",
  width: "device-width",
  initialScale: 1,
};

export default function ZhLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN" className={fontVars}>
      <body className="font-sans antialiased">
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
