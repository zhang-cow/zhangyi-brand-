// content.en.ts — English copy for the international version of the site.
// Mirrors the shape of `siteContent` / `cards` in content.ts.
// Assets (images, videos, links) stay shared — only text lives here.

export const siteContentEn = {
  hero: {
    greeting: "Hi, I'm Zhang Yi",
    slogan: "Step into the unknown, create value.",
    intro: [
      "From campus to industry.",
      "From coursework to real projects.",
      "These past few years I've been sharpening what I can do.",
      "I hope it's something you can use.",
    ],
    cta: "Get in touch",
    scrollHint: "Scroll to learn more",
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
        company: "Tidong Technology",
        role: "AIGC Advertising Operations Intern",
        period: "May 2026 — Jul 2026",
        bullets: [
          {
            title: "AI creative production & client delivery",
            content:
              "Produced and iterated AI-generated ad creative against overseas advertiser briefs — 500+ banners, 30+ videos and 50+ landing pages in three months. Clients included Trip.com, Shopee, TTS and Zalora; a Trip.com video and a Shopee banner were picked as the team's creatives of the month (averaging over USD 400 daily spend).",
          },
          {
            title: "Creative optimisation",
            content:
              "Tracked CTR, spend and channel-level metrics to run data analysis, side-by-side creative tests and ad-set optimisation.",
          },
          {
            title: "Template testing",
            content:
              "Tested multiple Bundle creative templates and tuned the creative strategy to each app's style; some templates lifted CTR by 23.02% after launch.",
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
            title: "Brand content operations",
            content:
              "Ran the brand's content matrix across domestic and overseas platforms (WeChat Official Account, WeChat Channels, Douyin, LinkedIn / Instagram / Facebook), producing 20+ articles and 20+ short videos; derivative content passed 30k cumulative views.",
          },
          {
            title: "Product marketing & overseas communications",
            content:
              "Worked closely on global selling-point positioning and product-line promotion for the flagship AB18(EJ) Plus and the NEO series.",
          },
          {
            title: "Trade show planning",
            content:
              "Supported early planning for Bauma China in Shanghai — designed the visitor route through the booth and backed overseas channel comms, livestream execution and show press materials.",
          },
        ],
      },
      {
        key: "meimei" as const,
        company: "Meimai Technology",
        role: "Temu Marketplace Operations Intern",
        period: "Jun 2025 — Aug 2025",
        bullets: [
          {
            title: "Performance ad optimisation",
            content:
              "Ran in-platform ad experiments, using A/B tests to refine targeting, control cost per acquisition and cut wasted impressions. Daily and weekly review cycles lifted store impressions by 10% and conversion rate by 12%.",
          },
          {
            title: "Full-lifecycle product operations",
            content:
              "Owned the DREAM PAIRS Temu store — listing compliance, after-sales tickets and core risk controls. Took products through the full launch flow at a 98% listing approval rate and 100% on-time after-sales response, measurably reducing dispute rates.",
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
          "Owned topic selection, writing and layout end to end, then reviewed reach, shares and reader comments to steer future topics and headlines. 200k+ total reads, with a single post hitting 8,000 views in one day — an account record — and several pieces winning Hunan University journalism awards.",
        linkText: "Read the article",
      },
      {
        platform: "Xiaohongshu (RED) Profile",
        description:
          "Run entirely solo, from topic and planning through production, publishing and post-mortem. 1,300+ followers and three posts past 10,000 likes.",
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
    detail: "200k+ WeChat reads; 1,300+ RED followers with 3 posts past 10k likes",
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
      "Meimai Technology staff badge",
      "A working day at Meimai Technology",
      "The Meimai Technology team",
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
