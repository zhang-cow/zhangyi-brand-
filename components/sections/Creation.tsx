import { Container } from "@/components/core/Container";
import { Section } from "@/components/core/Section";
import { FadeIn } from "@/components/core/FadeIn";
import { WeChatCard } from "@/components/interactive/WeChatCard";
import { siteContent, wechatArticle } from "@/content/content";

/**
 * Chapter 02 — First Creation.
 * Story first, tool second. One story only (library new-media).
 * Ends on a quiet, image-free reflection — the site's first pause.
 */
export function Creation() {
  const { chapter2 } = siteContent;

  return (
    <Section id="creation">
      <Container className="w-full">
        {/* Title + opening line */}
        <div className="max-w-prose">
          <FadeIn as="h2" className="text-h2 text-ink">
            {chapter2.title}
          </FadeIn>

          <FadeIn delay={100} className="mt-10 space-y-1 text-body text-ink">
            {chapter2.intro.map((line, i) => (
              <p key={i}>{line}</p>
            ))}
          </FadeIn>
        </div>

        {/* Story text (left) next to the WeChat article (right) */}
        <div className="mt-16 grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <FadeIn className="space-y-1 text-body text-muted">
            {chapter2.story.map((line, i) => (
              <p key={i}>{line}</p>
            ))}
          </FadeIn>

          <FadeIn delay={120} className="flex justify-center lg:justify-end">
            <WeChatCard article={wechatArticle} />
          </FadeIn>
        </div>

        {/* Reflection: quiet, no image, generous whitespace */}
        <div className="mx-auto mt-32 max-w-prose">
          <FadeIn className="space-y-1 text-h3 leading-relaxed text-ink">
            {chapter2.ending.map((line, i) => (
              <p key={i}>{line}</p>
            ))}
          </FadeIn>
        </div>
      </Container>
    </Section>
  );
}
