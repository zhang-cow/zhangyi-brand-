import { Container } from "./Container";
import { footer } from "@/content/site";

/**
 * Minimal footer. Only copyright + "Made with Next.js". No ICP, no legal.
 */
export function Footer() {
  return (
    <footer className="border-t border-line py-12">
      <Container className="flex flex-col items-center justify-between gap-2 text-small text-muted sm:flex-row">
        <span>{footer.copyright}</span>
        <span>{footer.madeWith}</span>
      </Container>
    </footer>
  );
}
