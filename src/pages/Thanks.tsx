import { Link, useSearchParams } from "react-router-dom";
import { ArrowRight, MessageCircle, Phone } from "lucide-react";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { PHONE_HREF } from "@/data/brand";

export default function Thanks() {
  const [params] = useSearchParams();
  const leadId = params.get("lead");

  return (
    <div className="pb-20">
      <Container className="py-16">
        <div className="mx-auto max-w-2xl rounded-3xl border border-[var(--border)] bg-[var(--panel)] p-6 shadow-[var(--shadow)] sm:p-10">
          <div className="text-xs font-semibold tracking-[0.22em] uppercase text-[var(--muted)]">Заявка принята</div>
          <h1 className="mt-3 font-display text-4xl leading-[1.02] tracking-[-0.03em] sm:text-5xl">
            Мы свяжемся с вами в ближайшее время
          </h1>
          <div className="mt-5 text-[15px] leading-6 text-[var(--muted)]">
            Обычно отвечаем в течение 15–30 минут в рабочее время. Подготовим подбор проектов и ориентир по смете.
          </div>
          {leadId ? (
            <div className="mt-4 rounded-2xl border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-xs text-[var(--muted)]">
              Номер заявки: <span className="font-medium text-[var(--ink)]">{leadId}</span>
            </div>
          ) : null}

          <div className="mt-7 grid gap-3 sm:grid-cols-2">
            <a href={PHONE_HREF}>
              <Button variant="primary" size="lg" className="w-full">
                <Phone className="h-4 w-4" />
                Позвонить сейчас
              </Button>
            </a>
            <a href="https://t.me/" target="_blank" rel="noreferrer">
              <Button variant="secondary" size="lg" className="w-full">
                <MessageCircle className="h-4 w-4" />
                Написать в Telegram
              </Button>
            </a>
          </div>

          <div className="mt-8 flex items-center justify-between gap-4 border-t border-[var(--border)] pt-6">
            <Link to="/" className="text-sm font-medium text-[var(--muted)] hover:text-[var(--ink)]">
              Вернуться на главную
            </Link>
            <Link to="/#projects">
              <Button variant="ghost" size="sm">
                Смотреть проекты
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </Container>
    </div>
  );
}
