// i18n.ts — locale plumbing for the static export.
// Chinese lives at "/", English at "/en/". No runtime detection: each route
// renders its own locale, and the switcher is a plain link between them.

import {
  siteContent,
  cards,
  heroPortrait,
  educationImage,
  experienceImages,
  tripVideos,
  wechatArticle,
  xiaohongshu,
} from "./content";
import { siteContentEn, cardCopyEn, navEn, assetTextEn } from "./content.en";

export type Locale = "zh" | "en";

export const localeConfig = {
  zh: { htmlLang: "zh-CN", href: "/", label: "中文", switchTo: "EN" },
  en: { htmlLang: "en", href: "/en/", label: "English", switchTo: "中文" },
} as const;

/** Visible copy for a locale. Shapes match, so components stay locale-agnostic. */
export function getCopy(locale: Locale) {
  return locale === "en" ? siteContentEn : siteContent;
}

/** Cards with locale-specific text merged over the shared asset data. */
export function getCards(locale: Locale) {
  if (locale === "zh") return cards;
  return cards.map((card) => {
    const copy = cardCopyEn[card.id];
    return copy ? { ...card, ...copy } : card;
  });
}

export function getNav(locale: Locale) {
  return locale === "en" ? navEn : navZh;
}

/**
 * Assets with locale-appropriate alt text / titles. Image and video paths are
 * shared; only the human-readable strings swap, so screen readers on the
 * English page don't get Chinese alt text.
 */
export function getAssets(locale: Locale) {
  if (locale === "zh") {
    return {
      heroPortrait,
      educationImage,
      experienceImages,
      tripVideos,
      wechatArticle,
      xiaohongshu,
    };
  }

  const t = assetTextEn;
  return {
    heroPortrait: { ...heroPortrait, alt: t.heroPortraitAlt },
    educationImage: { ...educationImage, alt: t.educationImageAlt },
    experienceImages: {
      tidong: experienceImages.tidong.map((img, i) => ({
        ...img,
        alt: t.experienceAlts.tidong[i] ?? img.alt,
      })),
      xingbang: experienceImages.xingbang.map((img, i) => ({
        ...img,
        alt: t.experienceAlts.xingbang[i] ?? img.alt,
      })),
      meimei: experienceImages.meimei.map((img, i) => ({
        ...img,
        alt: t.experienceAlts.meimei[i] ?? img.alt,
      })),
    },
    tripVideos: tripVideos.map((v, i) => ({ ...v, alt: t.videoAlt(i + 1) })),
    wechatArticle: { ...wechatArticle, title: t.wechatTitle },
    xiaohongshu: {
      ...xiaohongshu,
      nickname: t.xiaohongshuNickname,
      intro: t.xiaohongshuIntro,
    },
  };
}

const navZh = {
  logo: "张怡",
  links: [
    { label: "关于", href: "#hero" },
    { label: "教育", href: "#education" },
    { label: "经历", href: "#experience" },
    { label: "作品", href: "#works" },
    { label: "技能", href: "#skills" },
    { label: "联系", href: "#contact" },
  ],
};
