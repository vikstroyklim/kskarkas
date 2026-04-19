import type React from "react";
import { cn } from "@/lib/utils";

export function SectionHeader({
  eyebrow,
  title,
  description,
  className,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("max-w-2xl", className)}>
      {eyebrow ? (
        <div className="text-xs font-semibold tracking-[0.22em] uppercase text-[var(--muted)]">{eyebrow}</div>
      ) : null}
      <h2 className="mt-3 font-display text-3xl leading-[1.05] tracking-[-0.02em] sm:text-4xl">{title}</h2>
      {description ? <p className="mt-4 text-[15px] leading-6 text-[var(--muted)]">{description}</p> : null}
    </div>
  );
}

