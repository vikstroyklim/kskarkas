import type React from "react";
import { ArrowDown, ArrowRight, BadgeCheck, Camera, FileText, Hammer, ShieldCheck, Timer, WalletCards } from "lucide-react";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { BRAND_NAME } from "@/data/brand";

function HeroChip({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--panel)] px-4 py-2 text-xs font-semibold tracking-[0.22em] uppercase text-[var(--muted)] shadow-[0_18px_44px_rgba(14,15,18,.08)] backdrop-blur">
      <span className="text-[var(--wood)]">{icon}</span>
      {label}
    </div>
  );
}

function HeroFeature({
  icon,
  title,
  desc,
}: {
  icon: React.ReactNode;
  title: string;
  desc: string;
}) {
  return (
    <div className="rounded-3xl border border-[var(--border)] bg-[var(--panel)] p-5 shadow-[0_18px_44px_rgba(14,15,18,.10)]">
      <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[var(--border)] bg-[var(--bg)] text-[var(--wood)]">
        {icon}
      </div>
      <div className="mt-4 font-display text-xl leading-[1.06] tracking-[-0.02em]">{title}</div>
      <div className="mt-2 text-[15px] leading-6 text-[var(--muted)]">{desc}</div>
    </div>
  );
}

export function HomeHero({
  heroImage,
  onOpenQuiz,
  onScrollProjects,
}: {
  heroImage: string;
  onOpenQuiz: () => void;
  onScrollProjects: () => void;
}) {
  return (
    <section className="relative overflow-hidden pt-16 sm:pt-24">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 grain opacity-25" />
        <div className="absolute -left-24 top-10 h-[520px] w-[520px] rounded-full bg-[var(--wood)]/22 blur-[140px]" />
        <div className="absolute -right-32 -top-12 h-[620px] w-[620px] rounded-full bg-[var(--accent)]/18 blur-[160px]" />
      </div>

      <Container className="relative pb-12 sm:pb-16">
        <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-stretch">
          <div className="flex h-full flex-col">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <HeroChip icon={<ShieldCheck className="h-4 w-4" />} label={BRAND_NAME} />
                <HeroChip icon={<BadgeCheck className="h-4 w-4" />} label="договор • гарантия" />
                <HeroChip icon={<WalletCards className="h-4 w-4" />} label="фикс. смета" />
              </div>

              <h1 className="mt-7 max-w-[18ch] font-display text-5xl leading-[0.95] tracking-[-0.05em] text-[var(--ink)] sm:text-6xl">
                Каркасные дома под ключ — спокойно и прозрачно
              </h1>
              <p className="mt-5 max-w-2xl text-[15px] leading-6 text-[var(--muted)]">
                Фиксируем комплектацию и стоимость до старта. Работаем по этапам, показываем фотоотчёты и сдаём узлы по
                чек‑листу.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Button variant="primary" size="lg" onClick={onOpenQuiz} className="sm:w-auto">
                  Подбор + расчёт сметы
                  <ArrowRight className="h-4 w-4" />
                </Button>
                <Button variant="secondary" size="lg" className="sm:w-auto" onClick={onScrollProjects}>
                  Смотреть проекты
                  <ArrowDown className="h-4 w-4" />
                </Button>
              </div>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-3 lg:mt-auto">
              <HeroFeature
                icon={<FileText className="h-5 w-5" />}
                title="Договор и этапы"
                desc="Сроки и границы ответственности фиксируем заранее."
              />
              <HeroFeature
                icon={<Hammer className="h-5 w-5" />}
                title="Контроль качества"
                desc="Узлы и материалы проверяем на этапах, без «на словах»."
              />
              <HeroFeature
                icon={<Camera className="h-5 w-5" />}
                title="Фотоотчёты"
                desc="Вы видите прогресс строительства и приёмку каждого узла."
              />
            </div>
          </div>

          <div className="relative h-full">
            <div className="absolute -inset-6 rounded-[36px] bg-[var(--accent)]/10 blur-2xl" />
            <div className="relative flex h-full flex-col overflow-hidden rounded-[36px] border border-[var(--border)] bg-[var(--panel)] shadow-[0_28px_80px_rgba(14,15,18,.20)]">
              <div className="relative aspect-[4/3]">
                <img src={heroImage} alt="Проект каркасного дома" className="absolute inset-0 h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                <div className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full border border-white/18 bg-black/45 px-4 py-2 text-xs font-semibold tracking-[0.22em] uppercase text-white backdrop-blur">
                  <Timer className="h-4 w-4 text-[var(--accent)]" />
                  смета за 15 минут
                </div>
              </div>

              <div className="flex-1 p-6 sm:p-7">
                <div className="text-xs font-semibold tracking-[0.22em] uppercase text-[var(--muted)]">Быстрый старт</div>
                <div className="mt-2 font-display text-3xl leading-[1.05] tracking-[-0.02em] text-[var(--ink)]">
                  Подбор проекта и комплектации под участок
                </div>
                <div className="mt-3 text-[15px] leading-6 text-[var(--muted)]">
                  Ответим с вариантом комплектации и сметой. Без размытых «от…» и доплат “по ходу”.
                </div>

                <div className="mt-6 grid gap-3 sm:grid-cols-3">
                  <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg)] px-4 py-3">
                    <div className="text-xs font-semibold tracking-[0.22em] uppercase text-[var(--muted)]">Смета</div>
                    <div className="mt-1 font-display text-2xl leading-none">15 мин</div>
                  </div>
                  <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg)] px-4 py-3">
                    <div className="text-xs font-semibold tracking-[0.22em] uppercase text-[var(--muted)]">Этапы</div>
                    <div className="mt-1 font-display text-2xl leading-none">прозрачно</div>
                  </div>
                  <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg)] px-4 py-3">
                    <div className="text-xs font-semibold tracking-[0.22em] uppercase text-[var(--muted)]">Контроль</div>
                    <div className="mt-1 whitespace-nowrap font-display text-2xl leading-none">без отклонений</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
