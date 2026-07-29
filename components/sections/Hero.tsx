import { Container } from "@/components/core/Container";
import { FadeIn } from "@/components/core/FadeIn";
import { SmartImage } from "@/components/interactive/SmartImage";
import { siteContent, heroImage } from "@/content/content";

/**
 * Chapter 01 — Hero. The visual entry point.
 * Image-dominant, text light. Title → English → intro → scroll.
 * Absolutely quiet: no works, no skills, no logos, no data.
 */
export function Hero() {
  const { hero } = siteContent;

  return (
    <section
      id="hero"
      className="relative flex min-h-screen w-full items-center pt-18"
    >
      <Container className="grid w-full grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
        {/* Text — left, the lead */}
        <div className="order-2 lg:order-1 lg:col-span-7">
          <FadeIn as="h1" className="text-h1 leading-tight text-ink">
            {hero.sloganCN}
          </FadeIn>
          <FadeIn as="p" delay={120} className="mt-4 font-normal text-muted">
            <span className="text-h3 font-normal tracking-tight">
              {hero.sloganEN}
            </span>
          </FadeIn>

          <FadeIn delay={240} className="mt-10 space-y-2 text-body text-muted">
            {hero.description.map((line, i) => (
              <p key={i}>{line}</p>
            ))}
          </FadeIn>
        </div>

        {/* Image — right, smaller, a quiet companion (not the focus) */}
        <div className="order-1 flex justify-center lg:order-2 lg:col-span-5 lg:justify-end">
          <FadeIn delay={100} className="w-full max-w-[300px] lg:max-w-[340px]">
            <SmartImage
              src={heroImage.src}
              alt={heroImage.alt}
              aspect="aspect-[3/4]"
              priority
              sizes="(max-width: 1024px) 60vw, 340px"
              placeholderLabel="主视觉 · 背包向前走（放入 /assets/hero/hero.jpg）"
            />
          </FadeIn>
        </div>
      </Container>

      {/* Scroll indicator */}
      <a
        href="#creation"
        className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-scroll-hint text-small text-muted"
        aria-label="继续浏览"
      >
        {hero.scroll}
      </a>
    </section>
  );
}
