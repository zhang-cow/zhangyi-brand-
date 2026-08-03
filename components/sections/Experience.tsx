import { Container } from "@/components/core/Container";
import { Section } from "@/components/core/Section";
import { FadeIn } from "@/components/core/FadeIn";
import { SmartImage } from "@/components/core/SmartImage";
import { RichText } from "@/components/core/RichText";
import { PhotoWall } from "@/components/interactive/PhotoWall";
import { getCopy, getAssets, type Locale } from "@/content/i18n";

export function Experience({ locale = "zh" }: { locale?: Locale }) {
  const { experience } = getCopy(locale);
  const { experienceImages } = getAssets(locale);

  return (
    <Section id="experience">
      <Container>
        <FadeIn>
          <div className="mb-16">
            <p className="text-small uppercase tracking-widest text-muted mb-3">
              {experience.subtitle}
            </p>
            <h2 className="text-h2 text-ink">{experience.title}</h2>
          </div>
        </FadeIn>

        <div className="space-y-8">
          {experience.jobs.map((job, idx) => (
            <FadeIn key={idx} delay={idx * 80}>
              <div className="bg-white/65 backdrop-blur-xl border border-white/50 rounded-card-lg shadow-subtle overflow-hidden">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
                  {/* 左侧：文字信息 */}
                  <div className="lg:col-span-5 p-8 lg:p-10 flex flex-col justify-center">
                    <span className="inline-flex w-fit items-center rounded-pill bg-green-primary/10 px-3 py-1 text-caption font-semibold text-green-primary">
                      {job.period}
                    </span>
                    <h3 className="mt-4 text-h3 text-ink">{job.company}</h3>
                    <p className="mt-1 text-body text-green-primary font-medium">
                      {job.role}
                    </p>

                    <ul className="mt-6 space-y-4">
                      {job.bullets.map((bullet, i) => (
                        <li key={i} className="relative pl-4">
                          <span className="absolute left-0 top-2 h-1.5 w-1.5 rounded-full bg-green-primary" />
                          <p className="text-body text-ink font-semibold">
                            {bullet.title}
                          </p>
                          <p className="mt-1 text-caption text-muted leading-relaxed">
                            <RichText text={bullet.content} />
                          </p>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* 右侧：配图 */}
                  <div className="lg:col-span-7 bg-gradient-to-br from-[#F2FBF5] to-[#E8F5EE] p-6 lg:p-8 flex items-center">
                    {job.key === "tidong" && (
                      <div className="grid grid-cols-2 gap-3 w-full">
                        {experienceImages.tidong.slice(0, 4).map((img, i) => (
                          <SmartImage
                            key={i}
                            src={img.src}
                            alt={img.alt}
                            aspect="aspect-[4/3]"
                            className="rounded-image shadow-subtle"
                          />
                        ))}
                        <div className="col-span-2">
                          <SmartImage
                            src={experienceImages.tidong[5].src}
                            alt={experienceImages.tidong[5].alt}
                            aspect="aspect-[2624/400]"
                            className="rounded-image shadow-subtle"
                          />
                        </div>
                      </div>
                    )}
                    {job.key === "xingbang" && (
                      <PhotoWall images={experienceImages.xingbang} />
                    )}
                    {job.key === "meimei" && (
                      <PhotoWall images={experienceImages.meimei} />
                    )}
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </Container>
    </Section>
  );
}
