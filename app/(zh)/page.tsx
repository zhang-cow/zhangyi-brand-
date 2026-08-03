import { PillNav } from "@/components/core/PillNav";
import { Hero } from "@/components/sections/Hero";
import { Education } from "@/components/sections/Education";
import { Experience } from "@/components/sections/Experience";
import { Works } from "@/components/sections/Works";
import { SkillsLife } from "@/components/sections/SkillsLife";
import { Contact } from "@/components/sections/Contact";

/**
 * 六段式求职作品集（中文版，根路径）
 * 01 关于我 → 02 教育背景 → 03 实习经历 → 04 个人作品 → 05 技能与爱好 → 06 联系我
 */
export default function Page() {
  return (
    <>
      <PillNav locale="zh" />
      <main>
        <Hero locale="zh" />
        <Education locale="zh" />
        <Experience locale="zh" />
        <Works locale="zh" />
        <SkillsLife locale="zh" />
        <Contact locale="zh" />
      </main>
    </>
  );
}
