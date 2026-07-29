// content.ts
// Personal Brand Website — single source of truth for all copy.
// React renders this. Assets live in /public/assets. The three stay decoupled.
// Copy is verbatim from the approved content docs — do not rewrite here.

import type {
  ContactInfo,
  GalleryItem,
  VideoAsset,
  ImageAsset,
  WeChatArticle,
  XiaohongshuProfile,
} from "@/types/content";

export const siteContent = {
  hero: {
    name: "张怡",
    school: "湖南大学｜英语专业",

    sloganCN: "走进未知，创造价值。",
    sloganEN: "Turning the unfamiliar into value.",

    description: [
      "从校园，到企业。",
      "从课堂，到真实项目。",
      "过去几年，我一直在尝试新的事情。",
      "这里记录了我的作品，也记录了这些经历，如何一点点塑造今天的我。",
    ],

    scroll: "继续了解 ↓",
  },

  chapter2: {
    title: "第一次创造",

    intro: [
      "第一次让我有成就感的，",
      "不是完成一项任务。",
      "而是创造一些原本不存在的东西。",
    ],

    story: [
      "大学期间，我加入了图书馆新媒体团队。",
      "第一次真正参与内容策划与制作。",
      "为了让更多人愿意停下来阅读，",
      "我开始尝试不同的表达方式。",
      "在推文中加入 SVG、GIF 等动态内容，",
      "让信息变得更生动，也更容易理解。",
    ],

    ending: [
      "也是从那时候开始。",
      "我发现，",
      "创造，",
      "本身就是一件很快乐的事情。",
    ],
  },

  chapter3: {
    title: "从想法，到结果",

    subtitleCN: "代表作品",
    subtitleEN: "Selected Works",

    intro: [
      "后来，",
      "创造变成了我的工作。",
      "不同的项目，有不同的问题。",
      "而我的工作，",
      "就是把想法，",
      "变成真正的结果。",
    ],

    works: [
      {
        title: "Trip.com AI Video",
        type: "video" as const,
        description: [
          "一个需求，",
          "一支完整的视频。",
          "从脚本构思、",
          "AI 生成、",
          "剪辑制作，",
          "到最终交付，",
          "我独立完成整个内容生产流程。",
        ],
      },
      {
        title: "Trip Banner",
        type: "image" as const,
        description: [
          "面对不同国家、",
          "不同尺寸、",
          "不同投放场景，",
          "我持续输出能够直接用于营销投放的视觉内容。",
        ],
      },
      {
        title: "小红书",
        type: "link" as const,
        description: [
          "工作之外，",
          "我也保持内容创作。",
          "从选题、",
          "策划、",
          "制作，",
          "到发布和复盘，",
          "不断尝试新的表达方式。",
          "目前累计 1300+ 粉丝，",
          "也产出过多篇高互动内容。",
        ],
      },
    ],
  },

  chapter4: {
    title: "选择未知",

    intro: [
      "后来，",
      "我选择走进一个全新的环境。",
      "新的课堂。",
      "新的文化。",
      "新的生活方式。",
      "每一天，",
      "都需要重新适应。",
      "也正是在这些陌生里，",
      "我学会了更快地学习，",
      "也更加主动地面对变化。",
    ],

    ending: ["我不害怕陌生。", "我害怕的是，", "一成不变。"],
  },

  chapter5: {
    title: "Still Becoming",

    content: [
      "故事暂时写到这里。",
      "但我相信，",
      "未来还会有新的环境、",
      "新的挑战、",
      "新的故事。",
      "而我，",
      "也会继续向前。",
    ],

    cta: {
      email: "Email",
      phone: "Phone",
    },

    ending: ["谢谢你看到这里。", "期待与你见面。"],
  },
};

// ── Asset bindings ───────────────────────────────────────────────
// Paths point at /public/assets. Fill these as real files arrive.
// Empty string = not yet provided → component shows a replaceable placeholder.

export const heroImage: ImageAsset = {
  src: "/assets/hero/hero.jpg",
  alt: "张怡，背着背包向前走",
};

// Chapter 02 — one WeChat article (title lives inside the cover image)
export const wechatArticle: WeChatArticle = {
  title: "",
  url: "https://mp.weixin.qq.com/s/VlC9Axg6UjNu3ymMmdbECg",
  cover: "/assets/wechat/cover.jpg",
};

// Chapter 03 — 4 Trip.com AI videos (2x2 grid, equal weight)
export const tripVideos: VideoAsset[] = [
  { src: "/assets/videos/trip-01.mp4", poster: "/assets/videos/trip-01.jpg", alt: "Trip.com AI 视频 1" },
  { src: "/assets/videos/trip-02.mp4", poster: "/assets/videos/trip-02.jpg", alt: "Trip.com AI 视频 2" },
  { src: "/assets/videos/trip-03.mp4", poster: "/assets/videos/trip-03.jpg", alt: "Trip.com AI 视频 3" },
  { src: "/assets/videos/trip-04.mp4", poster: "/assets/videos/trip-04.jpg", alt: "Trip.com AI 视频 4" },
];

// Chapter 03 — 8 Trip banners. All are ~6.4:1 wide ad strips → full-width stack.
export const tripBanners: ImageAsset[] = [
  { src: "/assets/banners/banner-01.png", alt: "Trip Banner 1" },
  { src: "/assets/banners/banner-02.png", alt: "Trip Banner 2" },
  { src: "/assets/banners/banner-03.jpg", alt: "Trip Banner 3" },
  { src: "/assets/banners/banner-04.jpg", alt: "Trip Banner 4" },
  { src: "/assets/banners/banner-05.png", alt: "Trip Banner 5" },
  { src: "/assets/banners/banner-06.png", alt: "Trip Banner 6" },
  { src: "/assets/banners/banner-07.png", alt: "Trip Banner 7" },
  { src: "/assets/banners/banner-08.png", alt: "Trip Banner 8" },
];

// Chapter 03 — Xiaohongshu card. Nickname lives inside the screenshot.
export const xiaohongshu: XiaohongshuProfile = {
  nickname: "",
  intro: "",
  url: "https://xhslink.cn/m/Aou8jOhPiaj",
  avatar: "/assets/xiaohongshu/home.jpg",
};

// Chapter 04 — Journey carousel. 4 photos, auto-advancing. Caption = "first time…".
export const journeyGallery: GalleryItem[] = [
  { title: "潜水", src: "/assets/gallery/diving.png", caption: "第一次潜水", alt: "潜水" },
  { title: "国际交流", src: "/assets/gallery/exchange.jpg", caption: "第一次参加海外交流", alt: "国际交流" },
  { title: "环保走秀", src: "/assets/gallery/fashion.jpg", caption: "第一次走上舞台", alt: "环保走秀" },
  { title: "露营", src: "/assets/gallery/camping.jpg", caption: "第一次露营", alt: "露营" },
];

// Chapter 05 — contact (Resume removed; the site link lives on the résumé itself)
export const contact: ContactInfo = {
  email: "zy1233214@gmail.com",
  phone: "18207931420",
};
