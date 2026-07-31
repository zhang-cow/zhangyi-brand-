// Shared content types. React renders these; content/ owns the values.

export type WorkType = "video" | "image" | "link";

export interface VideoAsset {
  /** public path, e.g. /assets/videos/trip-01.mp4 */
  src: string;
  /** optional poster frame */
  poster?: string;
  alt: string;
}

export interface ImageAsset {
  src: string;
  alt: string;
}

export interface GalleryItem {
  /** category / label, from content */
  title: string;
  /** public image path */
  src: string;
  /** short caption — what changed in me (<= 18 chars) */
  caption: string;
  alt: string;
}

export interface WeChatArticle {
  title: string;
  url: string;
  cover: string; // public path to cover image
}

export interface XiaohongshuProfile {
  nickname: string;
  intro: string;
  url: string;
  avatar: string; // public path
}

export interface ContactInfo {
  email: string;
  phone: string;
  wechat: string;
}
