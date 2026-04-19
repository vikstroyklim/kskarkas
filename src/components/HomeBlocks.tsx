import type React from "react";
import { Button } from "@/components/Button";

export function Metric({
  icon,
  title,
  value,
  desc,
}: {
  icon: React.ReactNode;
  title: string;
  value: string;
  desc: string;
}) {
  return (
    <div className="flex items-start gap-3 rounded-2xl border border-white/14 bg-white/8 px-4 py-3">
      <div className="mt-1 flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 text-white">{icon}</div>
      <div className="min-w-0">
        <div className="text-xs font-semibold tracking-[0.22em] uppercase text-white/70">{title}</div>
        <div className="mt-1 font-display text-2xl leading-none">{value}</div>
        <div className="mt-1 text-xs text-white/70">{desc}</div>
      </div>
    </div>
  );
}

export function ProcessCard({ step, title, items }: { step: string; title: string; items: string[] }) {
  return (
    <div className="rounded-3xl border border-[var(--border)] bg-[var(--panel)] p-6 shadow-[0_18px_44px_rgba(14,15,18,.10)]">
      <div className="flex items-baseline justify-between gap-3">
        <div className="text-xs font-semibold tracking-[0.22em] uppercase text-[var(--muted)]">Этап {step}</div>
        <div className="font-display text-xl leading-none text-[var(--wood)]">{step}</div>
      </div>
      <div className="mt-3 font-display text-2xl leading-[1.06] tracking-[-0.02em]">{title}</div>
      <div className="mt-4 grid gap-2 text-[15px] leading-6 text-[var(--muted)]">
        {items.map((x) => (
          <div key={x} className="flex items-start gap-2">
            <span className="mt-2 h-1 w-1 rounded-full bg-[var(--wood)]" />
            <div>{x}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function TrustCard({
  icon,
  title,
  desc,
}: {
  icon: React.ReactNode;
  title: string;
  desc: string;
}) {
  return (
    <div className="rounded-3xl border border-[var(--border)] bg-[var(--panel)] p-6 shadow-[0_18px_44px_rgba(14,15,18,.10)]">
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[var(--border)] bg-[var(--bg)] text-[var(--wood)]">
        {icon}
      </div>
      <div className="mt-4 font-display text-2xl leading-[1.06] tracking-[-0.02em]">{title}</div>
      <div className="mt-3 text-[15px] leading-6 text-[var(--muted)]">{desc}</div>
    </div>
  );
}

export function ContactCard({
  title,
  value,
  href,
}: {
  title: string;
  value: string;
  href?: string;
}) {
  const content = (
    <div className="rounded-3xl border border-[var(--border)] bg-[var(--panel)] px-5 py-4 transition hover:-translate-y-0.5 hover:shadow-[0_24px_60px_rgba(14,15,18,.14)]">
      <div className="text-xs font-semibold tracking-[0.22em] uppercase text-[var(--muted)]">{title}</div>
      <div className="mt-2 font-medium text-[var(--ink)]">{value}</div>
    </div>
  );

  if (href) {
    return (
      <a
        href={href}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel={href.startsWith("http") ? "noreferrer" : undefined}
        className="block"
      >
        {content}
      </a>
    );
  }

  return content;
}

export function LocationCard({
  kind,
  title,
  address,
  hours,
  note,
  mapHref,
}: {
  kind: string;
  title: string;
  address: string;
  hours?: string;
  note?: string;
  mapHref?: string;
}) {
  return (
    <div className="rounded-3xl border border-[var(--border)] bg-[var(--panel)] px-5 py-5 shadow-[0_18px_44px_rgba(14,15,18,.10)]">
      <div className="text-xs font-semibold tracking-[0.22em] uppercase text-[var(--muted)]">{kind}</div>
      <div className="mt-2 font-display text-2xl leading-[1.06] tracking-[-0.02em]">{title}</div>
      <div className="mt-3 text-[15px] leading-6 text-[var(--muted)]">{address}</div>
      {hours ? <div className="mt-2 text-sm font-medium text-[var(--ink)]">{hours}</div> : null}
      {note ? <div className="mt-2 text-sm text-[var(--muted)]">{note}</div> : null}
      {mapHref ? (
        <div className="mt-4">
          <a href={mapHref} target="_blank" rel="noreferrer">
            <Button variant="secondary" size="sm" className="rounded-lg">
              Построить маршрут
            </Button>
          </a>
        </div>
      ) : null}
    </div>
  );
}
