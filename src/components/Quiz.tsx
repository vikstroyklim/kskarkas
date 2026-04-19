import { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/Button";
import { LeadForm } from "@/components/LeadForm";
import type { LeadPayload } from "@/utils/leads";

type QuizState = {
  region?: string;
  area?: string;
  floors?: "1" | "2";
  budget?: string;
  timeline?: string;
};

const REGIONS = ["Москва и МО", "СПб и ЛО", "ЦФО", "СЗФО", "ЮФО", "Другое"];
const AREAS = ["до 80 м²", "80–120 м²", "120–160 м²", "160+ м²"];
const BUDGETS = ["до 4 млн", "4–6 млн", "6–8 млн", "8+ млн"];
const TIMELINES = ["как можно быстрее", "в течение 3 месяцев", "3–6 месяцев", "планирую заранее"];

export function Quiz({ onDone }: { onDone: (leadId: string) => void }) {
  const [step, setStep] = useState(0);
  const [state, setState] = useState<QuizState>({});

  const steps = useMemo(
    () => [
      {
        label: "Регион",
        render: () => (
          <GridOptions
            options={REGIONS}
            value={state.region}
            onPick={(v) => setState((s) => ({ ...s, region: v }))}
          />
        ),
        canNext: Boolean(state.region),
      },
      {
        label: "Площадь",
        render: () => (
          <GridOptions options={AREAS} value={state.area} onPick={(v) => setState((s) => ({ ...s, area: v }))} />
        ),
        canNext: Boolean(state.area),
      },
      {
        label: "Этажность",
        render: () => (
          <GridOptions
            options={["1 этаж", "2 этажа"]}
            value={state.floors === "1" ? "1 этаж" : state.floors === "2" ? "2 этажа" : undefined}
            onPick={(v) => setState((s) => ({ ...s, floors: v.startsWith("1") ? "1" : "2" }))}
          />
        ),
        canNext: Boolean(state.floors),
      },
      {
        label: "Бюджет",
        render: () => (
          <GridOptions
            options={BUDGETS}
            value={state.budget}
            onPick={(v) => setState((s) => ({ ...s, budget: v }))}
          />
        ),
        canNext: Boolean(state.budget),
      },
      {
        label: "Сроки",
        render: () => (
          <GridOptions
            options={TIMELINES}
            value={state.timeline}
            onPick={(v) => setState((s) => ({ ...s, timeline: v }))}
          />
        ),
        canNext: Boolean(state.timeline),
      },
      {
        label: "Контакт",
        render: () => (
          <LeadForm
            source="quiz"
            headline="Оставьте телефон — пришлём подбор и расчёт сметы"
            quiz={state as LeadPayload["quiz"]}
            onSuccess={(id) => onDone(id)}
          />
        ),
        canNext: true,
      },
    ],
    [onDone, state],
  );

  const current = steps[step];
  const progress = Math.round(((step + 1) / steps.length) * 100);

  return (
    <div>
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="text-xs font-semibold tracking-[0.22em] uppercase text-[var(--muted)]">Квиз</div>
          <div className="mt-2 flex items-center gap-2 font-display text-2xl leading-tight">
            Подбор дома по вашим параметрам
            <Sparkles className="h-5 w-5 text-[var(--accent)]" />
          </div>
          <div className="mt-2 text-sm leading-6 text-[var(--muted)]">
            5 быстрых шагов. На выходе — подбор проектов и ориентир по смете.
          </div>
        </div>
        <div className="hidden min-w-[160px] flex-col items-end gap-2 sm:flex">
          <div className="text-xs font-semibold tracking-[0.22em] uppercase text-[var(--muted)]">
            {progress}% готово
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-black/10 dark:bg-white/10">
            <div className="h-full rounded-full bg-[var(--accent)] transition-[width]" style={{ width: `${progress}%` }} />
          </div>
        </div>
      </div>

      <div className="mt-5 rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-5">
        <div className="flex items-center justify-between gap-3">
          <div className="text-xs font-semibold tracking-[0.22em] uppercase text-[var(--muted)]">
            Шаг {step + 1} из {steps.length}: {current.label}
          </div>
          <div className="h-2 w-24 overflow-hidden rounded-full bg-black/10 dark:bg-white/10 sm:hidden">
            <div className="h-full rounded-full bg-[var(--accent)] transition-[width]" style={{ width: `${progress}%` }} />
          </div>
        </div>
        <div className="mt-4">{current.render()}</div>

        {step < steps.length - 1 ? (
          <div className="mt-6 flex items-center justify-between gap-3">
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => setStep((s) => Math.max(0, s - 1))}
              disabled={step === 0}
            >
              <ChevronLeft className="h-4 w-4" />
              Назад
            </Button>
            <Button
              type="button"
              variant="primary"
              size="sm"
              onClick={() => setStep((s) => Math.min(steps.length - 1, s + 1))}
              disabled={!current.canNext}
            >
              Далее
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        ) : null}
      </div>
    </div>
  );
}

function GridOptions({
  options,
  value,
  onPick,
}: {
  options: string[];
  value?: string;
  onPick: (v: string) => void;
}) {
  return (
    <div className="grid gap-2 sm:grid-cols-2">
      {options.map((opt) => (
        <button
          key={opt}
          type="button"
          onClick={() => onPick(opt)}
          className={cn(
            "flex min-h-12 items-center justify-between gap-3 rounded-xl border px-4 text-left text-sm font-medium transition",
            value === opt
              ? "border-[var(--accent)] bg-[var(--panel)]"
              : "border-[var(--border)] bg-[var(--panel)] hover:bg-white/80 dark:hover:bg-white/10",
          )}
        >
          <span>{opt}</span>
          <span
            className={cn(
              "h-5 w-5 rounded-full border",
              value === opt ? "border-[var(--accent)] bg-[var(--accent)]" : "border-[var(--border)]",
            )}
          />
        </button>
      ))}
    </div>
  );
}

