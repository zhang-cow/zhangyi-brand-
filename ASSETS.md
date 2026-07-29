# 素材放置清单 · Asset Placement Checklist

把真实素材按下面的路径丢进去即可，代码会自动读取。
文件没到位时，页面会显示灰色虚线占位框（不会报错，也不会用假图）。
**只需放文件 + 在 `content/content.ts` 顶部填几个链接/文本，不用改组件。**

---

## Chapter 01 — Hero（主视觉）

| 放什么 | 路径 |
|---|---|
| 背包向前走的照片（1 张，横或竖都行，建议高清） | `public/assets/hero/hero.jpg` |

> 想换文件名 / 格式（如 .webp）：改 `content/content.ts` 里的 `heroImage.src`。

---

## Chapter 02 — 图书馆公众号（1 篇文章）

1. 文章封面图 → `public/assets/wechat/cover.jpg`
2. 在 `content/content.ts` 的 `wechatArticle` 填：
   - `title`：文章标题
   - `url`：公众号文章链接（点击卡片新标签打开）

> 封面抓不到就先放占位，等你给图。

---

## Chapter 03 — 代表作品

### Project 01 · Trip.com AI Video（4 个视频）
放 4 个 MP4（等大 2×2 网格，hover 静音自动播放，点击放大）：

| 路径 | 可选封面帧 |
|---|---|
| `public/assets/videos/trip-01.mp4` | `public/assets/videos/trip-01.jpg` |
| `public/assets/videos/trip-02.mp4` | `public/assets/videos/trip-02.jpg` |
| `public/assets/videos/trip-03.mp4` | `public/assets/videos/trip-03.jpg` |
| `public/assets/videos/trip-04.mp4` | `public/assets/videos/trip-04.jpg` |

> 封面帧（.jpg）可不放；不放则用视频首帧。建议放，首屏更干净。

### Project 02 · Trip Banner（8 张图）
`public/assets/banners/banner-01.jpg` … `banner-08.jpg`（静态网格，点击放大）

### Project 03 · 小红书（主页卡片）
1. 头像 → `public/assets/xiaohongshu/avatar.jpg`
2. 在 `content/content.ts` 的 `xiaohongshu` 填：
   - `nickname`：小红书昵称
   - `url`：主页链接
   - `intro`：一句简介（已预填「1300+ 粉丝 · 多篇高互动内容」，可改）

---

## Chapter 04 — 选择未知（Journey Gallery）

放照片（等大权重的图库，点击放大）：

| 分类 | 路径 |
|---|---|
| 国际交流 | `public/assets/gallery/exchange.jpg` |
| 环保时装秀 | `public/assets/gallery/fashion.jpg` |
| 潜水 | `public/assets/gallery/diving.jpg` |
| 阿里山 | `public/assets/gallery/alishan.jpg` |
| 台湾生活 | `public/assets/gallery/life.jpg` |

> 可选：在 `content/content.ts` 的 `journeyGallery` 给每张填一句 `caption`
> （讲「我改变了什么」，≤18 字，hover 时淡入。留空则不显示 caption）。

**注意**：素材规范文档里 Ch04 一度写成 4 张（含 Camping）。
我目前按 `content.ts` 的 5 张（含阿里山、台湾生活）实现。
若你要改成 4 张，告诉我，我删掉对应条目即可。

---

## Chapter 05 — 联系方式

在 `content/content.ts` 的 `contact` 填：
- `email`：邮箱（点击唤起邮件客户端）
- `phone`：电话（桌面点击复制，手机点击拨号）

简历 PDF → `public/resume/zhangyi-resume.pdf`
（Header 右上角 Resume 按钮 + Ch05 都指向它，点击新标签打开）

---

## 字体说明

设计规范指定中文用 HarmonyOS Sans。它不在免费 CDN，
目前用 **Noto Sans SC（思源黑体）** 作为临时替代，气质接近。
拿到 HarmonyOS Sans 字体文件后告诉我，我用 next/font/local 自托管替换。

---

## 待补充的文本（汇总，填在 content/content.ts 顶部）

- [ ] 公众号文章 `title` + `url`
- [ ] 小红书 `nickname` + `url`
- [ ] 邮箱 `email`
- [ ] 电话 `phone`
