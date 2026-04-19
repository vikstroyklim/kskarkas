import { useMemo } from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { ProjectCard } from "@/components/ProjectCard";
import { SectionHeader } from "@/components/SectionHeader";
import { projectLines, projects } from "@/data/projects";

export function ProjectsSection({ onOpenQuiz }: { onOpenQuiz: () => void }) {
  const projectsByLine = useMemo(
    () =>
      projectLines.map((line) => ({
        line,
        items: projects.filter((p) => p.lineId === line.id),
      })),
    [],
  );

  return (
    <section id="projects" className="mt-16 border-t border-[var(--border)] pt-14 sm:mt-24 sm:pt-20">
      <Container>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader
            eyebrow="Проекты"
            title="Выберите дом. Мы зафиксируем комплектацию и смету."
            description="6 линеек, 36 проектов. На странице проекта — комплектации, сроки и заявка на смету."
          />
          <Button variant="primary" size="md" onClick={onOpenQuiz} className="self-start lg:self-auto">
            Подобрать под участок
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>

        <div className="mt-10 grid gap-12">
          {projectsByLine.map(({ line, items }) => (
            <div key={line.id}>
              <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <div className="text-xs font-semibold tracking-[0.22em] uppercase text-[var(--muted)]">Линейка</div>
                  <div className="mt-2 font-display text-3xl leading-none tracking-[-0.02em]">{line.title}</div>
                  <div className="mt-2 max-w-2xl text-[15px] leading-6 text-[var(--muted)]">{line.subtitle}</div>
                </div>
                <div className="text-xs font-semibold tracking-[0.22em] uppercase text-[var(--muted)]">{items.length} проектов</div>
              </div>
              <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {items.map((p) => (
                  <ProjectCard key={p.slug} project={p} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
