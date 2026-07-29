import { Header } from "@/components/core/Header";
import { Footer } from "@/components/core/Footer";
import { Hero } from "@/components/sections/Hero";
import { Creation } from "@/components/sections/Creation";
import { Works } from "@/components/sections/Works";
import { Unknown } from "@/components/sections/Unknown";
import { StillBecoming } from "@/components/sections/StillBecoming";

/**
 * Single-page scroll. Chapter order is fixed:
 * 01 Hero → 02 First Creation → 03 Selected Works → 04 Choosing the Unknown → 05 Still Becoming
 */
export default function Page() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Creation />
        <Works />
        <Unknown />
        <StillBecoming />
      </main>
      <Footer />
    </>
  );
}
