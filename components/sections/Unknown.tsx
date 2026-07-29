import { Container } from "@/components/core/Container";
import { Section } from "@/components/core/Section";
import { FadeIn } from "@/components/core/FadeIn";
import { JourneyCarousel } from "@/components/interactive/JourneyCarousel";
import { siteContent, journeyGallery } from "@/content/content";

/**
 * Chapter 04 — Choosing the Unknown.
 * Left: intro text. Right: auto-advancing photo carousel with caption below.
 * Ends on a big, quiet, image-free line.
 */
export function Unknown() {
  const { chapter4 } = siteContent;

  return (
    <Section id="unknown">
      <Container className="w-full">
        {/* Title */}
        <FadeIn as="h2" className="text-h2 text-ink">
          {chapter4.title}
        </FadeIn>

        {/* Two-column: text left, carousel right */}
        <div className="mt-12 grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <FadeIn className="space-y-1 text-body text-muted">
            {chapter4.intro.map((line, i) => (
              <p key={i}>{line}</p>
            ))}
          </FadeIn>

          <FadeIn delay={120}>
            <JourneyCarousel items={journeyGallery} />
          </FadeIn>
        </div>

        {/* Ending — the most important line on the site. Big, spacious, no image. */}
        <div className="mx-auto mt-40 max-w-prose">
          <FadeIn className="space-y-1 text-h2 leading-tight text-ink">
            {chapter4.ending.map((line, i) => (
              <p key={i}>{line}</p>
            ))}
          </FadeIn>
        </div>
      </Container>
    </Section>
  );
}
