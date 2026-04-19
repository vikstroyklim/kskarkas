import { useMemo, useState } from "react";
import { Phone, Send, MessageCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/Button";
import type { LeadPayload, LeadSource } from "@/utils/leads";
import { submitLead } from "@/utils/leads";
import { PHONE_HREF } from "@/data/brand";

type ContactMethod = "phone" | "telegram" | "whatsapp";

function normalizePhone(raw: string) {
  const digits = raw.replace(/\D+/g, "");
  if (digits.startsWith("8") && digits.length === 11) return `+7${digits.slice(1)}`;
  if (digits.startsWith("7") && digits.length === 11) return `+${digits}`;
  if (digits.length === 10) return `+7${digits}`;
  return raw.trim();
}

export function LeadForm({
  source,
  headline,
  projectSlug,
  packageId,
  quiz,
  onSuccess,
  className,
}: {
  source: LeadSource;
  headline?: string;
  projectSlug?: string;
  packageId?: LeadPayload["packageId"];
  quiz?: LeadPayload["quiz"];
  onSuccess: (leadId: string) => void;
  className?: string;
}) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [method, setMethod] = useState<ContactMethod>("phone");
  const [touched, setTouched] = useState(false);

  const normalized = useMemo(() => normalizePhone(phone), [phone]);
  const phoneValid = normalized.replace(/\D+/g, "").length >= 11;

  const canSubmit = phoneValid;

  return (
    <form
      className={cn("rounded-2xl border border-[var(--border)] bg-[var(--panel)] p-5", className)}
      onSubmit={(e) => {
        e.preventDefault();
        setTouched(true);
        if (!canSubmit) return;

        const lead = submitLead({
          source,
          name: name.trim() || undefined,
          phone: normalized,
          contactMethod: method,
          projectSlug,
          packageId,
          quiz,
        });
        onSuccess(lead.id);
      }}
    >
      {headline ? <div className="font-display text-xl leading-tight">{headline}</div> : null}
      <div className="mt-4 grid gap-3">
        <label className="grid gap-1">
          <div className="text-xs font-semibold tracking-[0.18em] uppercase text-[var(--muted)]">Как к вам обращаться</div>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Имя (необязательно)"
            className="h-12 rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 text-[15px] outline-none focus:border-[var(--accent)]"
          />
        </label>

        <label className="grid gap-1">
          <div className="text-xs font-semibold tracking-[0.18em] uppercase text-[var(--muted)]">Телефон</div>
          <div className="relative">
            <Phone className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--muted)]" />
            <input
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+7 (999) 000-00-00"
              inputMode="tel"
              className={cn(
                "h-12 w-full rounded-xl border bg-[var(--bg)] pl-11 pr-4 text-[15px] outline-none focus:border-[var(--accent)]",
                touched && !phoneValid ? "border-[var(--accent)]" : "border-[var(--border)]",
              )}
            />
          </div>
          {touched && !phoneValid ? (
            <div className="text-xs text-[var(--accent)]">Проверьте номер: достаточно 10–11 цифр.</div>
          ) : null}
        </label>

        <div className="grid gap-2">
          <div className="text-xs font-semibold tracking-[0.18em] uppercase text-[var(--muted)]">Куда удобнее ответить</div>
          <div className="grid grid-cols-3 gap-2">
            <button
              type="button"
              onClick={() => setMethod("phone")}
              className={cn(
                "h-11 rounded-xl border px-3 text-sm font-medium transition",
                method === "phone"
                  ? "border-[var(--accent)] bg-[var(--bg)]"
                  : "border-[var(--border)] bg-white/30 hover:bg-white/50 dark:bg-white/5 dark:hover:bg-white/10",
              )}
            >
              Телефон
            </button>
            <button
              type="button"
              onClick={() => setMethod("telegram")}
              className={cn(
                "h-11 rounded-xl border px-3 text-sm font-medium transition",
                method === "telegram"
                  ? "border-[var(--accent)] bg-[var(--bg)]"
                  : "border-[var(--border)] bg-white/30 hover:bg-white/50 dark:bg-white/5 dark:hover:bg-white/10",
              )}
            >
              Telegram
            </button>
            <button
              type="button"
              onClick={() => setMethod("whatsapp")}
              className={cn(
                "h-11 rounded-xl border px-3 text-sm font-medium transition",
                method === "whatsapp"
                  ? "border-[var(--accent)] bg-[var(--bg)]"
                  : "border-[var(--border)] bg-white/30 hover:bg-white/50 dark:bg-white/5 dark:hover:bg-white/10",
              )}
            >
              WhatsApp
            </button>
          </div>
        </div>
      </div>

      <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="text-xs leading-5 text-[var(--muted)]">
          Нажимая кнопку, вы соглашаетесь с политикой обработки персональных данных.
        </div>
        <Button variant="primary" size="md" type="submit" className="sm:shrink-0">
          <Send className="h-4 w-4" />
          Отправить
        </Button>
      </div>

      <div className="mt-4 grid gap-2 rounded-xl border border-[var(--border)] bg-[var(--bg)] p-4 text-sm text-[var(--muted)]">
        <div className="flex items-center justify-between gap-3">
          <div className="font-medium text-[var(--ink)]">Нужно быстро?</div>
          <div className="flex items-center gap-2">
            <a href={PHONE_HREF}>
              <Button variant="secondary" size="sm" className="rounded-lg">
                <Phone className="h-4 w-4" />
                Звонок
              </Button>
            </a>
            <a href="https://t.me/" target="_blank" rel="noreferrer">
              <Button variant="secondary" size="sm" className="rounded-lg">
                <MessageCircle className="h-4 w-4" />
                Telegram
              </Button>
            </a>
          </div>
        </div>
      </div>
    </form>
  );
}
