import { Container } from "@/components/core/Container";
import { Section } from "@/components/core/Section";
import { FadeIn } from "@/components/core/FadeIn";
import { RichText } from "@/components/core/RichText";
import { VideoGrid } from "@/components/interactive/VideoGrid";
import { WeChatCard } from "@/components/interactive/WeChatCard";
import { XiaohongshuCard } from "@/components/interactive/XiaohongshuCard";
import { getCopy, getAssets, type Locale } from "@/content/i18n";

export function Works({ locale = "zh" }: { locale?: Locale }) {
  const { works } = getCopy(locale);
  const { tripVideos, wechatArticle, xiaohongshu } = getAssets(locale);

  return (
    <Section id="works">
      <Container>
        <FadeIn>
          <div className="mb-16">
            <p className="text-small uppercase tracking-widest text-muted mb-3">
              {works.subtitle}
            </p>
            <h2 className="text-h2 text-ink">{works.title}</h2>
          </div>
        </FadeIn>

        {/* AIGC 作品：Trip.com 视频 */}
        <div className="mb-24">
          <FadeIn>
            <h3 className="text-h3 text-ink mb-4">{works.aigc.title}</h3>
            <p className="text-body text-muted mb-8 max-w-prose">
              {works.aigc.description}
            </p>
          </FadeIn>
          <FadeIn delay={120}>
            <VideoGrid videos={tripVideos} />
          </FadeIn>
        </div>

        {/* 内容作品：公众号 + 小红书 */}
        <div className="space-y-16">
          {works.content.map((item, idx) => (
            <FadeIn key={idx} delay={idx * 100}>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div>
                  <h3 className="text-h3 text-ink mb-4">{item.platform}</h3>
                  <p className="text-body text-muted leading-relaxed mb-6">
                    <RichText text={item.description} />
                  </p>
                  <a
                    href={idx === 0 ? wechatArticle.url : xiaohongshu.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block px-6 py-2 bg-green-primary text-white rounded-pill text-caption font-semibold hover:bg-green-primary/90 transition-colors"
                  >
                    {item.linkText}
                  </a>
                </div>
                <div className="flex justify-center lg:justify-end">
                  {idx === 0 ? (
                    <WeChatCard
                      article={wechatArticle}
                      label={works.wechatCardLabel}
                    />
                  ) : (
                    <XiaohongshuCard
                      profile={xiaohongshu}
                      label={works.xiaohongshuCardLabel}
                    />
                  )}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </Container>
    </Section>
  );
}
