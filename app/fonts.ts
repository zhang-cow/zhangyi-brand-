import { Inter, Noto_Sans_SC } from "next/font/google";

export const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

// Noto Sans SC stands in for HarmonyOS Sans until the licensed font is added.
export const notoSansSC = Noto_Sans_SC({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
  variable: "--font-noto-sans-sc",
});

export const fontVars = `${inter.variable} ${notoSansSC.variable}`;
