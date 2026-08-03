// content.ts — 六段式求职作品集，单一文案来源
// 所有copy按计划文档v3填写，资产路径指向 /public/assets

import type {
  ContactInfo,
  VideoAsset,
  ImageAsset,
  WeChatArticle,
  XiaohongshuProfile,
} from "@/types/content";

export const siteContent = {
  // 01 关于我
  hero: {
    greeting: "Hi，我是张怡",
    slogan: "走进未知，创造价值。",
    // 每个内层数组是一段；段内每个字符串是一行。
    intro: [
      [
        "从校园，到企业。",
        "从课堂，到真实项目。",
        "过去几年，我一直在提升自己的能力。",
        "希望我可以对你有意义。",
      ],
    ],
    cta: "联系我",
    scrollHint: "向下滑动了解更多",
  },

  // 02 教育背景
  education: {
    title: "教育背景",
    subtitle: "Education",
    school: "湖南大学",
    level: "985",
    major: "英语（本科）",
    period: "2023.09—至今",
    location: "湖南长沙",
    gpa: "GPA 3.68/4.0",
    honorsLabel: "荣誉",
    scores: ["雅思 7", "专四优秀（87）", "六级 607"],
    honors: [
      "湖南大学 2024 年度十佳优秀学生记者",
      "优秀学生干部",
      "国家励志奖学金",
      "湖南大学单项奖学金",
      "外研社国才杯辩论大赛湖南大学校选拔一等奖",
    ],
  },

  // 03 实习经历
  experience: {
    title: "实习经历",
    subtitle: "Internships",
    jobs: [
      {
        key: "tidong" as const,
        company: "钛动科技",
        role: "AIGC 广告运营实习生",
        period: "2026.05—2026.07",
        bullets: [
          {
            title: "AI 广告创意生产与客户服务",
            content:
              "根据海外广告主投放需求完成 AI 素材生产及创意迭代，三个月累计产出 Banner **500+**、Video **30+**、Landing Page **50+**。服务客户包括 Trip.com、Shopee、TTS、Zalora，其中 Trip 视频、Shopee Banner 入选团队月度爆款（当月日均消耗 **> 400 USD**）",
          },
          {
            title: "素材优化",
            content:
              "持续跟踪素材 CTR、消耗及多渠道核心指标，完成数据分析、横测及广告组素材优化",
          },
          {
            title: "模板测试",
            content:
              "参与多个 Bundle 创意模板测试，结合不同 App 风格优化素材策略，部分模板上线后 CTR 提升 **23.02%**",
          },
        ],
        imageType: "banners" as const,
      },
      {
        key: "xingbang" as const,
        company: "星邦智能",
        role: "品牌推广实习生",
        period: "2026.01—2026.04",
        bullets: [
          {
            title: "品牌内容运营",
            content:
              "参与品牌海内外全平台内容矩阵运营（公众号、视频号、抖音、LinkedIn / IG / FB），产出图文 **20+**、短视频 **20+**，二创内容累计播放 **3w+**",
          },
          {
            title: "产品营销与海外传播",
            content:
              "深度参与核心车型 AB18(EJ) Plus 及 NEO 系列全球营销卖点梳理与产品线推广",
          },
          {
            title: "展会策划",
            content:
              "参与上海宝马展（Bauma China）前期策划，为展会设计参观路线，支持海外渠道传播、直播执行与展会传播稿件资料",
          },
        ],
        imageType: "photo" as const,
      },
      {
        key: "meimei" as const,
        company: "美迈科技",
        role: "Temu 平台运营实习生",
        period: "2025.06—2025.08",
        bullets: [
          {
            title: "效果广告优化",
            content:
              "参与店铺站内广告投放实验，通过 A/B 测试优化投放策略、控制投放成本、减少无效曝光；通过日／周级高频复盘持续调优，店铺曝光量提升 **10%**、转化率提升 **12%**",
          },
          {
            title: "全生命周期商品运营",
            content:
              "负责 Dream pairs 品牌 Temu 店铺，聚焦商品合规上架、售后工单处理与核心管控，协助完成商品上线全流程，商品上架审核通过率 **98%**、售后响应时效 **100%**，有效降低纠纷率",
          },
        ],
        imageType: "photo" as const,
      },
    ],
  },

  // 04 个人作品
  works: {
    title: "个人作品",
    subtitle: "Selected Works",
    aigc: {
      title: "AIGC 视频",
      description:
        "根据广告主需求独立完成脚本构思、AI 生成、剪辑制作到最终交付的完整内容生产流程",
    },
    wechatCardLabel: "微信公众号 · 阅读原文",
    xiaohongshuCardLabel: "小红书 · 主页",
    content: [
      {
        platform: "图书馆公众号",
        description:
          "独立完成选题、撰稿、排版全流程；定期复盘流量、分享量与留言反馈，调整选题方向与标题表达。总阅读量 **20w+**，单篇单日浏览 **8000+**（创历史新高），多篇获湖南大学新闻奖。",
        linkText: "查看文章",
      },
      {
        platform: "小红书主页",
        description:
          "从选题、策划、制作到发布复盘独立运营。**1300+** 粉丝，万赞笔记 **3** 篇。",
        linkText: "访问主页",
      },
    ],
  },

  // 05 技能与爱好（抽卡）
  skillsLife: {
    title: "技能与爱好",
    subtitle: "Skills & Life",
    deckPrompt: "随机抽一张",
    flipAllPrompt: "一键全部翻面",
    completeHint: "已看完 9 张",
    resetPrompt: "重新开始",
    drawLabel: "抽一张",
    doneLabel: "已抽完",
    remainingLabel: (n: number) => `剩余 ${n} 张`,
    emptyHint: "点击左边的卡牌，翻开我的技能与爱好 →",
    skillTag: "Skill",
    lifeTag: "Life",
  },

  // 06 联系我
  contact: {
    title: "联系我",
    ending: ["谢谢你看到这里，", "期待与你见面。"],
    emailButton: "写邮件给我",
    copyButton: "复制邮箱",
    phoneButton: "电话",
    emailLabel: "邮箱",
    phoneLabel: "手机",
    wechatLabel: "微信",
    copiedLabel: "已复制 ✓",
    copyHint: "点击即可复制",
    resumeButton: "下载简历",
    resumeFile: "/zhangyi-resume.pdf",
    resumeFileName: "张怡-湖南大学.pdf",
    copyright: "© 2026 张怡",
  },
};

// ── 资产绑定 ──

export const heroPortrait: ImageAsset = {
  src: "/assets/hero/portrait.png",
  alt: "张怡",
};

export const educationImage: ImageAsset = {
  src: "/assets/education/hunan-university.jpg",
  alt: "湖南大学校园",
};

export const experienceImages = {
  tidong: [
    { src: "/assets/banners/banner-09.png", alt: "600×500 方图" },
    { src: "/assets/banners/banner-10.png", alt: "600×500 方图" },
    { src: "/assets/banners/banner-11.jpg", alt: "600×500 方图" },
    { src: "/assets/banners/banner-12.png", alt: "1200×627 横图" },
    { src: "/assets/banners/banner-13.png", alt: "1200×627 横图" },
    { src: "/assets/banners/banner-14.png", alt: "2624×400 超宽条" },
  ],
  xingbang: [
    { src: "/assets/experience/xingbang-work.jpg", alt: "星邦智能工作照" },
    { src: "/assets/experience/xingbang-2.jpg", alt: "星邦智能工作现场" },
    { src: "/assets/experience/xingbang-3.jpg", alt: "星邦智能团队合影" },
  ],
  meimei: [
    { src: "/assets/experience/meimei-badge.jpg", alt: "美迈科技入职工卡" },
    { src: "/assets/experience/meimei-2.jpg", alt: "美迈科技工作日常" },
    { src: "/assets/experience/meimei-3.jpg", alt: "美迈科技团队合影" },
  ],
};

export const tripVideos: VideoAsset[] = [
  {
    src: "/assets/videos/trip-01.mp4",
    poster: "/assets/videos/trip-01.jpg",
    alt: "AIGC 视频 1",
  },
  {
    src: "/assets/videos/trip-02.mp4",
    poster: "/assets/videos/trip-02.jpg",
    alt: "AIGC 视频 2",
  },
  {
    src: "/assets/videos/trip-03.mp4",
    poster: "/assets/videos/trip-03.jpg",
    alt: "AIGC 视频 3",
  },
  {
    src: "/assets/videos/trip-04.mp4",
    poster: "/assets/videos/trip-04.jpg",
    alt: "AIGC 视频 4",
  },
];

export const wechatArticle: WeChatArticle = {
  title: "图书馆公众号代表作",
  url: "https://mp.weixin.qq.com/s/VlC9Axg6UjNu3ymMmdbECg",
  cover: "/assets/works/wechat-cover.jpg",
};

export const xiaohongshu: XiaohongshuProfile = {
  nickname: "张怡",
  intro: "1300+ 粉丝 · 3 篇万赞笔记",
  url: "https://xhslink.cn/m/Aou8jOhPiaj",
  avatar: "/assets/works/xiaohongshu-home.jpg",
};

// 9张卡片数据
export const cards = [
  {
    id: 1,
    kind: "skill" as const,
    category: "技能",
    title: "英语",
    detail: "雅思 7 · 专四优秀 87 · 六级 607，可作工作语言",
    image: "/assets/cards/english.jpg",
    focus: "center 30%",
    icon: null,
  },
  {
    id: 2,
    kind: "skill" as const,
    category: "技能",
    title: "AI 工具",
    detail: "熟练使用 Claude Code、WorkBuddy 等 AI Agent 工具",
    image: "/assets/cards/ai-tools.jpg",
    focus: "center 35%",
    icon: null,
  },
  {
    id: 3,
    kind: "skill" as const,
    category: "技能",
    title: "内容创作",
    detail: "公众号阅读 **20w+**，小红书 **1300+** 粉、万赞笔记 **3** 篇",
    image: "/assets/cards/content.jpg",
    focus: "center 30%",
    icon: null,
  },
  {
    id: 4,
    kind: "skill" as const,
    category: "技能",
    title: "设计剪辑",
    detail: "熟练使用 photoshop，canva，剪映等工具",
    image: "/assets/cards/design.jpg",
    focus: "center 25%",
    icon: null,
  },
  {
    id: 5,
    kind: "skill" as const,
    category: "技能",
    title: "沟通协调",
    detail: "作为三下乡总负责人，带领团队获省级奖项",
    image: "/assets/cards/communication.jpg",
    focus: "center 40%",
    icon: null,
  },
  {
    id: 6,
    kind: "skill" as const,
    category: "技能",
    title: "跨文化适应",
    detail: "东吴大学一学期学分交换（台湾台北）",
    image: "/assets/cards/exchange.jpg",
    focus: "center 28%",
    icon: null,
  },
  {
    id: 7,
    kind: "life" as const,
    category: "爱好",
    title: "健身运动",
    detail: "喜欢散步爬山跳舞还有打羽毛球！",
    image: "/assets/cards/hiking.jpg",
    focus: "center 30%",
    icon: null,
  },
  {
    id: 8,
    kind: "life" as const,
    category: "爱好",
    title: "吉他弹唱",
    detail: "喜欢弹吉他和唱歌~",
    image: "/assets/cards/guitar.jpg",
    focus: "center 30%",
    icon: null,
  },
  {
    id: 9,
    kind: "life" as const,
    category: "爱好",
    title: "旅行",
    detail: "喜欢探索陌生的地方",
    image: "/assets/cards/diving.png",
    focus: "center 35%",
    icon: null,
  },
];

export const contactInfo: ContactInfo = {
  email: "zy1233214@gmail.com",
  phone: "18207471693",
  wechat: "18207931420",
};
