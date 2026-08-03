"use client";

import { useState } from "react";
import { Container } from "@/components/core/Container";
import { Section } from "@/components/core/Section";
import { FadeIn } from "@/components/core/FadeIn";
import { SmartImage } from "@/components/core/SmartImage";
import { RichText } from "@/components/core/RichText";
import { getCopy, getCards, type Locale } from "@/content/i18n";
import * as Icons from "lucide-react";

export function SkillsLife({ locale = "zh" }: { locale?: Locale }) {
  const { skillsLife } = getCopy(locale);
  const cards = getCards(locale);
  const [flipped, setFlipped] = useState<number[]>([]);

  const remainingCount = cards.length - flipped.length;
  const done = remainingCount === 0;

  const handleDraw = () => {
    if (done) return;
    const remaining = cards.filter((c) => !flipped.includes(c.id));
    const random = remaining[Math.floor(Math.random() * remaining.length)];
    setFlipped([...flipped, random.id]);
  };

  const handleFlipAll = () => setFlipped(cards.map((c) => c.id));
  const handleReset = () => setFlipped([]);

  return (
    <Section id="skills">
      <Container>
        <FadeIn>
          <div className="mb-12">
            <p className="text-small uppercase tracking-widest text-muted mb-3">
              {skillsLife.subtitle}
            </p>
            <h2 className="text-h2 text-ink">{skillsLife.title}</h2>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* ── 左侧：牌堆 ── */}
          <div className="lg:col-span-4 lg:sticky lg:top-28">
            <div className="flex flex-col items-center">
              <button
                onClick={handleDraw}
                disabled={done}
                className="group relative w-56 h-80 disabled:cursor-not-allowed"
                aria-label={skillsLife.deckPrompt}
              >
                {/* 叠层牌背 */}
                <span className="absolute inset-0 rounded-card-lg bg-green-dark/80 rotate-6 transition-transform group-hover:rotate-[9deg]" />
                <span className="absolute inset-0 rounded-card-lg bg-green-dark/90 -rotate-3 transition-transform group-hover:-rotate-6" />
                {/* 顶层牌背 */}
                <span className="absolute inset-0 rounded-card-lg bg-gradient-to-br from-green-primary to-green-dark shadow-glass flex flex-col items-center justify-center text-white overflow-hidden">
                  {/* 花纹装饰 */}
                  <span className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-white/10" />
                  <span className="pointer-events-none absolute -left-10 bottom-0 h-28 w-28 rounded-full bg-white/5" />
                  <Icons.Sparkles className="h-10 w-10 mb-3 opacity-90" />
                  <span className="text-h3 font-serif tracking-wide">
                    {done ? skillsLife.doneLabel : skillsLife.drawLabel}
                  </span>
                  <span className="mt-2 text-caption text-white/70">
                    {skillsLife.remainingLabel(remainingCount)}
                  </span>
                </span>
              </button>

              <div className="mt-8 flex flex-col items-center gap-3">
                {!done ? (
                  <button
                    onClick={handleFlipAll}
                    className="text-caption text-green-primary underline-offset-4 hover:underline"
                  >
                    {skillsLife.flipAllPrompt}
                  </button>
                ) : (
                  <button
                    onClick={handleReset}
                    className="px-6 py-2.5 bg-green-primary text-white rounded-pill text-caption font-semibold hover:bg-green-primary/90 transition-colors"
                  >
                    {skillsLife.resetPrompt}
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* ── 右侧：已抽出的卡片 ── */}
          <div className="lg:col-span-8">
            {flipped.length === 0 ? (
              <div className="flex min-h-[20rem] items-center justify-center rounded-card-lg border border-dashed border-green-primary/30 bg-white/40 text-center">
                <p className="text-body text-muted px-6">
                  {skillsLife.emptyHint}
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-5">
                {flipped.map((id, i) => {
                  const card = cards.find((c) => c.id === id)!;
                  return (
                    <Card
                      key={id}
                      card={card}
                      skillTag={skillsLife.skillTag}
                      lifeTag={skillsLife.lifeTag}
                      delay={i * 60}
                    />
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </Container>
    </Section>
  );
}

type CardData = ReturnType<typeof getCards>[number];

function Card({
  card,
  skillTag,
  lifeTag,
  delay = 0,
}: {
  card: CardData;
  skillTag: string;
  lifeTag: string;
  delay?: number;
}) {
  const Icon = card.icon ? (Icons as any)[card.icon] : null;
  const isSkill = card.kind === "skill";

  return (
    <FadeIn delay={delay}>
      <div className="group relative overflow-hidden rounded-card-lg shadow-glass transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
        {/* 2:3 竖屏卡面 */}
        <div className="relative aspect-[2/3] w-full bg-gradient-to-br from-green-primary/15 to-green-dark/25">
          {card.image ? (
            <SmartImage
              src={card.image}
              alt={card.title}
              aspect="aspect-[2/3]"
              focus={card.focus}
              className="transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            Icon && (
              <div className="flex h-full w-full items-center justify-center">
                <Icon className="h-16 w-16 text-green-primary" strokeWidth={1.4} />
              </div>
            )
          )}

          {/* 底部渐变遮罩 + 文字 */}
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-green-dark/90 via-green-dark/50 to-transparent p-4 pt-12">
            <span className="inline-block rounded-full bg-white/20 px-2 py-0.5 text-[11px] font-medium text-white/90 backdrop-blur-sm">
              {card.category}
            </span>
            <h3 className="mt-1.5 font-serif text-lg font-semibold text-white leading-tight">
              {card.title}
            </h3>
            <p className="mt-1 text-[12px] text-white/75 leading-snug">
              <RichText
                text={card.detail}
                strongClassName="font-semibold text-white"
              />
            </p>
          </div>

          {/* 角标花字 */}
          <span className="absolute right-3 top-3 text-caption font-serif italic text-white/60">
            {isSkill ? skillTag : lifeTag}
          </span>
        </div>
      </div>
    </FadeIn>
  );
}
