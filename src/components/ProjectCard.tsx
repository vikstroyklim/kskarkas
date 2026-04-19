import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { getProjectLine, type Project } from "@/data/projects";
import { formatRub } from "@/utils/format";

export function ProjectCard({ project, className }: { project: Project; className?: string }) {
  const minPrice = Math.min(...project.packages.map((p) => p.priceFrom));
  const cover = project.images[0];
  const line = getProjectLine(project.lineId);

  return (
    <Link
      to={`/projects/${project.slug}`}
      className={cn(
        "group relative overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--panel)] shadow-[0_18px_44px_rgba(14,15,18,.10)] transition hover:-translate-y-0.5 hover:shadow-[0_24px_60px_rgba(14,15,18,.18)]",
        className,
      )}
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <img
          src={cover.src}
          alt={cover.alt}
          loading="lazy"
          className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-[1.04]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
        {line ? (
          <div className="absolute left-4 top-4 rounded-full border border-white/25 bg-white/10 px-3 py-1 text-xs font-semibold tracking-[0.22em] uppercase text-white backdrop-blur">
            {line.title}
          </div>
        ) : null}
        <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-4">
          <div className="min-w-0">
            <div className="font-display text-xl leading-none tracking-[-0.02em] text-white">{project.title}</div>
            <div className="mt-1 text-xs tracking-[0.22em] uppercase text-white/70">
              {project.area} м² • {project.floors} этаж • от {formatRub(minPrice)} ₽
            </div>
          </div>
          <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-white backdrop-blur-sm transition group-hover:bg-white/15">
            <ArrowUpRight className="h-5 w-5" />
          </div>
        </div>
      </div>
      <div className="space-y-3 px-4 py-4">
        <div className="text-[15px] leading-6 text-[var(--muted)]">{project.tagline}</div>
        <div className="flex flex-wrap gap-2">
          {project.highlights.slice(0, 3).map((h) => (
            <div
              key={h}
              className="rounded-full border border-[var(--border)] bg-white/40 px-3 py-1 text-xs font-medium text-[var(--ink)] dark:bg-white/5"
            >
              {h}
            </div>
          ))}
        </div>
      </div>
    </Link>
  );
}
