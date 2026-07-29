import { Container } from "@/components/core/Container";
import { Section } from "@/components/core/Section";
import { FadeIn } from "@/components/core/FadeIn";
import { ContactActions } from "@/components/interactive/ContactActions";
import { siteContent, contact } from "@/content/content";

/**
 * Chapter 05 — Still Becoming. Not an ending, a next beginning.
 * Centered. Text → contact actions → closing lines.
 */
export function StillBecoming() {
  const { chapter5 } = siteContent;

  return (
    <Section id="contact" center className="text-center">
      <Container className="w-full">
        <div className="mx-auto max-w-prose">
          <FadeIn as="p" className="text-small uppercase tracking-widest text-muted">
            {chapter5.title}
          </FadeIn>

          <FadeIn delay={100} className="mt-8 space-y-1 text-h3 leading-relaxed text-ink">
            {chapter5.content.map((line, i) => (
              <p key={i}>{line}</p>
            ))}
          </FadeIn>

          {/* Contact actions */}
          <FadeIn delay={200} className="mt-14 flex justify-center">
            <ContactActions contact={contact} />
          </FadeIn>

          {/* Closing lines */}
          <FadeIn delay={280} className="mt-20 space-y-1 text-body text-muted">
            {chapter5.ending.map((line, i) => (
              <p key={i}>{line}</p>
            ))}
          </FadeIn>
        </div>
      </Container>
    </Section>
  );
}
