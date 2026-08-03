import { Container } from "@/components/core/Container";
import { FadeIn } from "@/components/core/FadeIn";
import { SmartImage } from "@/components/core/SmartImage";
import { Sheep } from "@/components/core/Sheep";
import { getCopy, getAssets, type Locale } from "@/content/i18n";

export function Hero({ locale = "zh" }: { locale?: Locale }) {
  const { hero } = getCopy(locale);
  const { heroPortrait } = getAssets(locale);

  return (
    <section
      id="hero"
      className="relative flex min-h-screen w-full items-center justify-center"
    >
      <Container className="grid w-full grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:items-start lg:gap-4">
        {/* 左侧：文字 */}
        <div className="order-2 lg:order-1 lg:col-span-5 lg:col-start-2 lg:flex lg:justify-end">
          <div className="lg:max-w-md">
            <FadeIn>
              <h1 className="text-h1 tracking-tight text-ink">{hero.greeting}</h1>
              <p className="mt-6 text-h3 font-semibold tracking-tight text-green-primary">
                {hero.slogan}
              </p>
            </FadeIn>

            <FadeIn delay={200}>
              <div className="mt-10 space-y-5 text-body leading-relaxed text-muted">
                {hero.intro.map((para, i) => (
                  <div key={i} className="space-y-1.5">
                    {para.map((line, j) => (
                      <p key={j}>{line}</p>
                    ))}
                  </div>
                ))}
              </div>
            </FadeIn>

            <FadeIn delay={360}>
              <div className="mt-10 flex items-center gap-2 text-caption text-muted/70">
                <svg
                  className="h-4 w-4 animate-bounce"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 14l-7 7m0 0l-7-7m7 7V3"
                  />
                </svg>
                <span>{hero.scrollHint}</span>
              </div>
            </FadeIn>
          </div>
        </div>

        {/* 右侧：人像 — 绿色圆形背景 + 小羊点缀 */}
        <div className="order-1 flex justify-center lg:order-2 lg:col-span-5 lg:justify-start lg:ml-[calc(-1*clamp(2rem,7vw,8rem))]">
          <FadeIn delay={100}>
            <div className="relative isolate w-[clamp(22rem,40vw,36rem)] lg:mt-[calc(-1*clamp(10rem,19vw,17rem))]">
              {/* 马卡龙淡绿小圆 — 只在人像身后露一点，不压到文字 */}
              <div
                aria-hidden
                className="absolute right-[8%] top-[26%] -z-10 aspect-square w-[46%] rounded-full bg-gradient-to-b from-[#E4F5EA] to-[#BCE5CB] opacity-70"
              />

              {/* 小羊 — 与结尾同一只，缓慢浮动 */}
              <Sheep className="absolute right-[1%] top-[18%] -z-10 w-10 animate-float opacity-90 drop-shadow-sm" />
              <Sheep className="absolute left-[30%] bottom-[22%] -z-10 w-12 animate-float opacity-90 drop-shadow-sm [animation-delay:2s]" />
              <Sheep className="absolute right-[20%] bottom-[4%] w-10 animate-float opacity-95 drop-shadow-sm [animation-delay:4s]" />

              <SmartImage
                src={heroPortrait.src}
                alt={heroPortrait.alt}
                natural
                priority
              />
            </div>
          </FadeIn>
        </div>
      </Container>
    </section>
  );
}
