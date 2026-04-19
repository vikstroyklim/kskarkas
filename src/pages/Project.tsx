import { useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Check, Shield } from "lucide-react";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { LeadForm } from "@/components/LeadForm";
import { projects } from "@/data/projects";
import type { PackageId } from "@/data/projects";
import { cn } from "@/lib/utils";
import { formatRub } from "@/utils/format";

export default function Project() {
  const { slug } = useParams();
  const navigate = useNavigate();

  const project = useMemo(() => projects.find((p) => p.slug === slug), [slug]);
  const [activeImg, setActiveImg] = useState(0);
  const [selectedPackage, setSelectedPackage] = useState<PackageId>("comfort");

  if (!project) {
    return (
      <Container className="py-20">
        <div className="max-w-xl rounded-2xl border border-[var(--border)] bg-[var(--panel)] p-6">
          <div className="font-display text-2xl">Проект не найден</div>
          <div className="mt-2 text-sm text-[var(--muted)]">Проверьте ссылку или выберите проект на главной.</div>
          <div className="mt-5">
            <Link to="/">
              <Button variant="primary">На главную</Button>
            </Link>
          </div>
        </div>
      </Container>
    );
  }

  const current = project.packages.find((p) => p.id === selectedPackage) ?? project.packages[0];
  const sameLine = projects.filter((p) => p.lineId === project.lineId && p.slug !== project.slug);
  const other = projects.filter((p) => p.lineId !== project.lineId && p.slug !== project.slug);
  const similar = [...sameLine, ...other].slice(0, 3);

  return (
    <div className="pb-20">
      <Container className="py-10">
        <div className="flex items-center justify-between gap-4">
          <Link to="/" className="inline-flex items-center gap-2 text-sm font-medium text-[var(--muted)] hover:text-[var(--ink)]">
            <ArrowLeft className="h-4 w-4" />
            Назад
          </Link>
          <div className="hidden items-center gap-2 sm:flex">
            <Shield className="h-4 w-4 text-[var(--wood)]" />
            <div className="text-xs font-semibold tracking-[0.22em] uppercase text-[var(--muted)]">
              Договор • гарантия • фикс. смета
            </div>
          </div>
        </div>

        <div className="mt-6 grid gap-8 lg:grid-cols-[1.45fr_0.95fr] lg:items-start">
          <div>
            <h1 className="font-display text-4xl leading-[1.02] tracking-[-0.03em] sm:text-5xl">{project.title}</h1>
            <div className="mt-3 text-[15px] leading-6 text-[var(--muted)]">{project.tagline}</div>

            <div className="mt-6 overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--panel)]">
              <div className="relative aspect-[16/10]">
                <img
                  src={project.images[activeImg]?.src}
                  alt={project.images[activeImg]?.alt}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex flex-wrap gap-2">
                  {project.highlights.map((h) => (
                    <div key={h} className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm">
                      {h}
                    </div>
                  ))}
                </div>
              </div>
              <div className="grid gap-3 p-4 sm:grid-cols-2">
                <div className="grid gap-1 rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-4">
                  <div className="text-xs font-semibold tracking-[0.22em] uppercase text-[var(--muted)]">Параметры</div>
                  <div className="mt-1 text-sm text-[var(--ink)]">
                    {project.area} м² • {project.floors} этаж • {project.bedrooms} спальни • {project.bathrooms} санузла
                  </div>
                  <div className="text-sm text-[var(--muted)]">Габариты: {project.size}</div>
                </div>
                <div className="grid gap-1 rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-4">
                  <div className="text-xs font-semibold tracking-[0.22em] uppercase text-[var(--muted)]">Сроки</div>
                  <div className="mt-1 text-sm text-[var(--ink)]">От {current.leadTimeWeeks}</div>
                  <div className="text-sm text-[var(--muted)]">Точный график фиксируем в договоре</div>
                </div>
              </div>
            </div>

            <div className="mt-6 grid gap-2 sm:grid-cols-3">
              {project.images.map((img, i) => (
                <button
                  key={img.alt}
                  type="button"
                  onClick={() => setActiveImg(i)}
                  className={cn(
                    "overflow-hidden rounded-2xl border transition",
                    i === activeImg ? "border-[var(--accent)]" : "border-[var(--border)] hover:border-[var(--muted)]",
                  )}
                >
                  <img src={img.src} alt={img.alt} className="aspect-[16/10] w-full object-cover" loading="lazy" />
                </button>
              ))}
            </div>
          </div>

          <div className="lg:sticky lg:top-24">
            <div className="rounded-3xl border border-[var(--border)] bg-[var(--panel)] p-5 shadow-[0_18px_44px_rgba(14,15,18,.12)]">
              <div className="text-xs font-semibold tracking-[0.22em] uppercase text-[var(--muted)]">Комплектации</div>
              <div className="mt-3 grid gap-2">
                {project.packages.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setSelectedPackage(p.id)}
                    className={cn(
                      "rounded-2xl border p-4 text-left transition",
                      p.id === selectedPackage
                        ? "border-[var(--accent)] bg-[var(--bg)]"
                        : "border-[var(--border)] bg-white/30 hover:bg-white/60 dark:bg-white/5 dark:hover:bg-white/10",
                    )}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="font-display text-xl leading-none">{p.title}</div>
                        <div className="mt-1 text-sm text-[var(--muted)]">{p.subtitle}</div>
                      </div>
                      {p.id === selectedPackage ? (
                        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--accent)] text-[var(--bg)]">
                          <Check className="h-4 w-4" />
                        </div>
                      ) : (
                        <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--panel)]" />
                      )}
                    </div>
                    <div className="mt-3 flex items-baseline justify-between gap-3">
                      <div className="text-sm font-medium text-[var(--ink)]">от {formatRub(p.priceFrom)} ₽</div>
                      <div className="text-xs text-[var(--muted)]">{p.leadTimeWeeks}</div>
                    </div>
                  </button>
                ))}
              </div>

              <div className="mt-4 rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-4">
                <div className="text-xs font-semibold tracking-[0.22em] uppercase text-[var(--muted)]">Что входит</div>
                <div className="mt-3 grid gap-2 text-sm text-[var(--muted)]">
                  {current.includes.map((x) => (
                    <div key={x} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-4 w-4 text-[var(--wood)]" />
                      <div>{x}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-4">
              <LeadForm
                source="project"
                headline="Получить смету по проекту"
                projectSlug={project.slug}
                packageId={selectedPackage}
                onSuccess={(leadId) => navigate(`/thanks?lead=${encodeURIComponent(leadId)}`)}
              />
            </div>
          </div>
        </div>

        <div className="mt-14">
          <div className="text-xs font-semibold tracking-[0.22em] uppercase text-[var(--muted)]">Похожие проекты</div>
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            {similar.map((p) => (
              <Link
                key={p.slug}
                to={`/projects/${p.slug}`}
                className="rounded-2xl border border-[var(--border)] bg-[var(--panel)] p-4 transition hover:-translate-y-0.5 hover:shadow-[0_24px_60px_rgba(14,15,18,.16)]"
              >
                <div className="aspect-[16/10] overflow-hidden rounded-2xl">
                  <img src={p.images[0].src} alt={p.images[0].alt} loading="lazy" className="h-full w-full object-cover" />
                </div>
                <div className="mt-3 font-display text-xl leading-none">{p.title}</div>
                <div className="mt-1 text-sm text-[var(--muted)]">{p.area} м² • от {formatRub(Math.min(...p.packages.map((x) => x.priceFrom)))} ₽</div>
              </Link>
            ))}
          </div>
        </div>
      </Container>
    </div>
  );
}
