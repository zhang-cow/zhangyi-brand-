// content.en.ts — English copy for the international version of the site.
// Mirrors the shape of `siteContent` / `cards` in content.ts.
// Assets (images, videos, links) stay shared — only text lives here.

export const siteContentEn = {
  hero: {
    greeting: "Hi, I'm Zhang Yi",
    slogan: "Turning the unfamiliar into value.",
    // Each inner array is one paragraph; its strings are separate lines.
    intro: [
      [
        "I enjoy stepping into unfamiliar environments,",
        "learning fast,",
        "and turning ideas into real outcomes.",
      ],
      [
        "From university projects to AI marketing internships,",
        "every experience has shaped the way I think,",
        "create, and solve problems.",
      ],
      ["I'm looking forward to creating something meaningful together."],
    ],
    cta: "Get in touch",
    scrollHint: "Explore my work",
  },

  education: {
    title: "Academic Background",
    subtitle: "Education",
    school: "Hunan University",
    level: "Project 985",
    major: "BA in English",
    period: "Sept 2023 — Present",
    location: "Changsha, Hunan, China",
    gpa: "GPA 3.68 / 4.0",
    honorsLabel: "Honours",
    scores: ["IELTS 7.0", "TEM-4 Excellent (87)", "CET-6 607"],
    honors: [
      "Top 10 Student Journalist, Hunan University, 2024",
      "Outstanding Student Leader",
      "National Endeavor Scholarship",
      "Hunan University Merit Scholarship",
      "First Prize, FLTRP Cup English Debating Competition (university round)",
    ],
  },

  experience: {
    title: "Internships",
    subtitle: "Experience",
    jobs: [
      {
        key: "tidong" as const,
        company: "Tec-Do Technology",
        role: "AIGC Advertising Operations Intern",
        period: "May 2026 — Jul 2026",
        bullets: [
          {
            title: "AI Creative Production",
            content:
              "Produced AI-powered advertising creatives for global performance campaigns, delivering **500+** banners, **30+** videos and **50+** landing pages within three months. Supported campaigns across travel, e-commerce and fintech clients. Two creatives became top-performing assets within the team, averaging **USD 400+** daily ad spend.",
          },
          {
            title: "Creative Optimisation",
            content:
              "Monitored creative performance through CTR, spend and delivery metrics, identifying optimisation opportunities across ad groups. Refined creative combinations, managed asset lifecycles and supported ongoing campaign performance improvements.",
          },
          {
            title: "Creative Experiments",
            content:
              "Matched creative templates to different app categories and evaluated post-launch performance across **17** Bundle scenarios. One core template achieved a **23.02%** CTR uplift, contributing to the team's creative testing framework.",
          },
        ],
      },
      {
        key: "xingbang" as const,
        company: "Sinoboom",
        role: "Brand Marketing Intern",
        period: "Jan 2026 — Apr 2026",
        bullets: [
          {
            title: "Brand Content Operations",
            content:
              "Managed brand content across domestic and overseas social media channels, producing **20+** articles and **20+** short videos. Repurposed campaign content generated **30,000+** cumulative views.",
          },
          {
            title: "Product Marketing & Global Communications",
            content:
              "Supported global product positioning and overseas marketing campaigns for the AB18(EJ) Plus and NEO series, collaborating with cross-functional teams to deliver marketing materials and campaign assets.",
          },
          {
            title: "Trade Show Marketing",
            content:
              "Supported early planning for Bauma China, contributing to exhibition preparation, livestream execution and media materials for global audiences.",
          },
        ],
      },
      {
        key: "meimei" as const,
        company: "Miracle Miles",
        role: "Temu Marketplace Operations Intern",
        period: "Jun 2025 — Aug 2025",
        bullets: [
          {
            title: "Performance Advertising Optimisation",
            content:
              "Conducted A/B testing to optimise product exposure and advertising performance. Daily and weekly performance reviews increased store impressions by **10%** and conversion rate by **12%**.",
          },
          {
            title: "Full-cycle Store Operations",
            content:
              "Supported end-to-end operations for the DREAM PAIRS Temu store, including product listing, compliance review, after-sales ticket handling and operational risk control. Maintained a **98%** listing approval rate and **100%** on-time customer response rate.",
          },
        ],
      },
    ],
  },

  works: {
    title: "Selected Works",
    subtitle: "Selected Works",
    aigc: {
      title: "AIGC Video",
      description:
        "End-to-end AI video production against advertiser briefs — script concept, AI generation, editing and final delivery, all handled solo.",
    },
    wechatCardLabel: "WeChat Official Account · Read the article",
    xiaohongshuCardLabel: "Xiaohongshu (RED) · Profile",
    content: [
      {
        platform: "University Library WeChat Account",
        description:
          "Owned topic selection, writing and layout end to end, then reviewed reach, shares and reader comments to steer future topics and headlines. **200k+** total reads, with a single post hitting **8,000** views in one day — an account record — and several pieces winning Hunan University journalism awards.",
        linkText: "Read the article",
      },
      {
        platform: "Xiaohongshu (RED) Profile",
        description:
          "Run entirely solo, from topic and planning through production, publishing and post-mortem. **1,300+** followers and **three** posts past **10,000** likes.",
        linkText: "Visit profile",
      },
    ],
  },

  skillsLife: {
    title: "Skills & Life",
    subtitle: "Skills & Life",
    deckPrompt: "Draw a random card",
    flipAllPrompt: "Flip them all",
    completeHint: "All 9 seen",
    resetPrompt: "Start over",
    drawLabel: "Draw one",
    doneLabel: "All drawn",
    remainingLabel: (n: number) => `${n} left`,
    emptyHint: "Tap the deck on the left to turn over my skills and interests →",
    skillTag: "Skill",
    lifeTag: "Life",
  },

  contact: {
    title: "Get in touch",
    ending: ["Thanks for reading this far,", "I'd love to hear from you."],
    emailButton: "Email me",
    copyButton: "Copy email",
    phoneButton: "Phone",
    emailLabel: "Email",
    phoneLabel: "Phone",
    wechatLabel: "WeChat",
    copiedLabel: "Copied ✓",
    copyHint: "Click any row to copy",
    resumeButton: "Download CV",
    resumeFile: "/zhangyi-resume.pdf",
    resumeFileName: "Zhang-Yi-CV-Hunan-University.pdf",
    copyright: "© 2026 Zhang Yi",
  },
};

/** Card copy, keyed by the `id` in content.ts so assets stay shared. */
export const cardCopyEn: Record<
  number,
  { category: string; title: string; detail: string }
> = {
  1: {
    category: "Skill",
    title: "English",
    detail: "IELTS 7.0 · TEM-4 Excellent (87) · CET-6 607 — fluent working language",
  },
  2: {
    category: "Skill",
    title: "AI tools",
    detail: "Comfortable with AI agent tooling such as Claude Code and WorkBuddy",
  },
  3: {
    category: "Skill",
    title: "Content creation",
    detail:
      "**200k+** WeChat reads; **1,300+** RED followers with **3** posts past **10k** likes",
  },
  4: {
    category: "Skill",
    title: "Design & editing",
    detail: "Photoshop, Canva and CapCut in day-to-day use",
  },
  5: {
    category: "Skill",
    title: "Leading a team",
    detail: "Led the rural outreach programme to a provincial-level award",
  },
  6: {
    category: "Skill",
    title: "Cross-cultural",
    detail: "One semester on exchange at Soochow University, Taipei",
  },
  7: {
    category: "Life",
    title: "Staying active",
    detail: "Walking, hiking, dancing and badminton",
  },
  8: {
    category: "Life",
    title: "Guitar & singing",
    detail: "I play guitar and sing for the fun of it",
  },
  9: {
    category: "Life",
    title: "Travel",
    detail: "Always up for somewhere I haven't been",
  },
};

/** English alt text / titles for the shared assets. Paths stay in content.ts. */
export const assetTextEn = {
  heroPortraitAlt: "Zhang Yi",
  educationImageAlt: "Hunan University campus",
  videoAlt: (n: number) => `AIGC video ${n}`,
  wechatTitle: "Featured piece from the university library account",
  xiaohongshuNickname: "Zhang Yi",
  xiaohongshuIntro: "1,300+ followers · 3 posts past 10k likes",
  experienceAlts: {
    tidong: [
      "600×500 square ad creative",
      "600×500 square ad creative",
      "600×500 square ad creative",
      "1200×627 landscape ad creative",
      "1200×627 landscape ad creative",
      "2624×400 ultra-wide banner",
    ],
    xingbang: [
      "At work at Sinoboom",
      "On site at Sinoboom",
      "The Sinoboom team",
    ],
    meimei: [
      "Miracle Miles staff badge",
      "A working day at Miracle Miles",
      "The Miracle Miles team",
    ],
  },
};

export const navEn = {
  logo: "Zhang Yi",
  links: [
    { label: "About", href: "#hero" },
    { label: "Education", href: "#education" },
    { label: "Experience", href: "#experience" },
    { label: "Works", href: "#works" },
    { label: "Skills", href: "#skills" },
    { label: "Contact", href: "#contact" },
  ],
};
