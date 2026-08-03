import { Container } from "@/components/core/Container";
import { Section } from "@/components/core/Section";
import { FadeIn } from "@/components/core/FadeIn";
import { SmartImage } from "@/components/core/SmartImage";
import { getCopy, getAssets, type Locale } from "@/content/i18n";

export function Education({ locale = "zh" }: { locale?: Locale }) {
  const { education } = getCopy(locale);
  const { educationImage } = getAssets(locale);

  // 荣誉按字数排序：短的在上，长的在下
  const sortedHonors = [...education.honors].sort((a, b) => a.length - b.length);

  return (
    <Section id="education">
      <Container>
        <FadeIn>
          <div className="mb-16">
            <p className="text-small uppercase tracking-widest text-muted mb-3">
              {education.subtitle}
            </p>
            <h2 className="text-h2 text-ink">{education.title}</h2>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* 左侧：校园照片 - 原始尺寸完整显示不裁剪 */}
          <FadeIn>
            <div className="relative mx-auto max-w-sm">
              <SmartImage
                src={educationImage.src}
                alt={educationImage.alt}
                natural
                className="rounded-card-lg shadow-subtle"
              />
            </div>
          </FadeIn>

          {/* 右侧：信息与荣誉 */}
          <FadeIn delay={120}>
            <div className="space-y-8">
              {/* 学校信息 */}
              <div>
                <h3 className="text-h3 text-ink">
                  {education.school}
                  <span className="ml-3 text-caption text-muted">
                    （{education.level}）
                  </span>
                </h3>
                <p className="mt-3 text-body text-muted">
                  {education.major} · {education.period} · {education.location}
                </p>
              </div>

              {/* 成绩 */}
              <div>
                <p className="text-body text-ink font-semibold">
                  {education.gpa}
                </p>
                <div className="mt-2 flex flex-wrap gap-3">
                  {education.scores.map((score, i) => (
                    <span
                      key={i}
                      className="px-4 py-2 bg-white/65 backdrop-blur-xl border border-white/50 rounded-pill text-caption text-muted"
                    >
                      {score}
                    </span>
                  ))}
                </div>
              </div>

              {/* 荣誉 - 按字数从短到长排序 */}
              <div>
                <p className="text-body text-ink font-semibold mb-4">
                  {education.honorsLabel}
                </p>
                <ul className="space-y-3">
                  {sortedHonors.map((honor, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-green-primary flex-shrink-0" />
                      <span className="text-body text-muted">{honor}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </FadeIn>
        </div>
      </Container>
    </Section>
  );
}
