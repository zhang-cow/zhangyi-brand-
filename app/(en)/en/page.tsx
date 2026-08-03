import { PillNav } from "@/components/core/PillNav";
import { Hero } from "@/components/sections/Hero";
import { Education } from "@/components/sections/Education";
import { Experience } from "@/components/sections/Experience";
import { Works } from "@/components/sections/Works";
import { SkillsLife } from "@/components/sections/SkillsLife";
import { Contact } from "@/components/sections/Contact";

/**
 * English version, served at /en/. Same six sections as the Chinese page —
 * only the copy differs (see content/content.en.ts).
 */
export default function EnPage() {
  return (
    <>
      <PillNav locale="en" />
      <main>
        <Hero locale="en" />
        <Education locale="en" />
        <Experience locale="en" />
        <Works locale="en" />
        <SkillsLife locale="en" />
        <Contact locale="en" />
      </main>
    </>
  );
}
