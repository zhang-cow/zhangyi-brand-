import { Container } from "@/components/core/Container";
import { Section } from "@/components/core/Section";
import { FadeIn } from "@/components/core/FadeIn";
import { VideoGrid } from "@/components/interactive/VideoGrid";
import { BannerGrid } from "@/components/interactive/BannerGrid";
import { XiaohongshuCard } from "@/components/interactive/XiaohongshuCard";
import {
  siteContent,
  tripVideos,
  tripBanners,
  xiaohongshu,
} from "@/content/content";

/**
 * Chapter 03 — Selected Works. The core of the site.
 * One short line per project, then the work speaks for itself.
 * Order: AI video → banners → content (Xiaohongshu).
 */
export function Works() {
  const { chapter3 } = siteContent;
  const [videoWork, bannerWork, contentWork] = chapter3.works;

  return (
    <Section id="works">
      <Container className="w-full">
        {/* Chapter opening */}
        <div className="max-w-prose">
          <FadeIn as="p" className="text-small uppercase tracking-widest text-muted">
            {chapter3.subtitleEN}
          </FadeIn>
          <FadeIn as="h2" delay={80} className="mt-3 text-h2 text-ink">
            {chapter3.title}
          </FadeIn>
          <FadeIn delay={140} className="mt-8 space-y-1 text-body text-muted">
            {chapter3.intro.map((line, i) => (
              <p key={i}>{line}</p>
            ))}
          </FadeIn>
        </div>

        {/* Project 01 — Trip.com AI Video */}
        <div className="mt-24">
          <FadeIn className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <h3 className="text-h3 text-ink">{videoWork.title}</h3>
            <p className="max-w-md text-caption text-muted">
              {videoWork.description.join("")}
            </p>
          </FadeIn>
          <FadeIn>
            <VideoGrid videos={tripVideos} />
          </FadeIn>
        </div>

        {/* Project 02 — Trip Banner */}
        <div className="mt-24">
          <FadeIn className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <h3 className="text-h3 text-ink">{bannerWork.title}</h3>
            <p className="max-w-md text-caption text-muted">
              {bannerWork.description.join("")}
            </p>
          </FadeIn>
          <FadeIn>
            <BannerGrid banners={tripBanners} />
          </FadeIn>
        </div>

        {/* Project 03 — Xiaohongshu: text left, screenshot right */}
        <div className="mt-24 grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <FadeIn>
            <h3 className="text-h3 text-ink">{contentWork.title}</h3>
            <p className="mt-6 text-body leading-relaxed text-muted">
              {contentWork.description.join("")}
            </p>
          </FadeIn>
          <FadeIn delay={120} className="flex justify-center lg:justify-end">
            <XiaohongshuCard profile={xiaohongshu} />
          </FadeIn>
        </div>
      </Container>
    </Section>
  );
}
