import type React from "react";
import { useId, useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export function AccordionItem({
  title,
  children,
  defaultOpen = false,
}: {
  title: React.ReactNode;
  children: React.ReactNode;
  defaultOpen?: boolean;
}) {
  const id = useId();
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--panel)] shadow-[0_18px_44px_rgba(14,15,18,.06)]">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((v) => !v)}
        className={cn(
          "group flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition hover:bg-white/70 dark:hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg)]",
          open ? "border-b border-[var(--border)]" : "",
        )}
      >
        <div className="text-[15px] font-semibold leading-6 tracking-[0.01em] text-[var(--ink)] sm:text-base">
          {title}
        </div>
        <ChevronDown
          className={cn(
            "h-5 w-5 shrink-0 text-[var(--muted)] transition group-hover:text-[var(--ink)]",
            open ? "rotate-180" : "rotate-0",
          )}
        />
      </button>
      <div
        id={id}
        className={cn(
          "grid transition-[grid-template-rows,opacity] duration-300 ease-out",
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
        )}
      >
        <div className="min-h-0 overflow-hidden">
          <div className="px-6 pb-6 pt-4 text-[15px] leading-6 text-[var(--muted)]">{children}</div>
        </div>
      </div>
    </div>
  );
}
