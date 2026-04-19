import { Container } from "@/components/Container";
import { BRAND_NAME, PHONE_DISPLAY, PHONE_HREF } from "@/data/brand";

export function Footer() {
  return (
    <footer className="border-t border-[var(--border)]">
      <Container className="py-10">
        <div className="grid gap-8 md:grid-cols-2 md:items-end">
          <div>
            <div className="font-display text-2xl tracking-[-0.02em]">{BRAND_NAME}</div>
            <div className="mt-2 max-w-md text-sm leading-6 text-[var(--muted)]">
              Проекты и строительство под ключ. Прозрачная смета, договор, контроль качества на каждом этапе.
            </div>
          </div>
          <div className="flex flex-col gap-2 text-sm text-[var(--muted)] md:items-end">
            <a href={PHONE_HREF} className="text-[var(--ink)]">
              {PHONE_DISPLAY}
            </a>
            <a href="mailto:hello@example.ru" className="text-[var(--ink)]">
              hello@example.ru
            </a>
            <div>Пн–Сб 9:00–19:00</div>
          </div>
        </div>
        <div className="mt-8 flex flex-col gap-2 border-t border-[var(--border)] pt-6 text-xs text-[var(--muted)] md:flex-row md:items-center md:justify-between">
          <div>© {new Date().getFullYear()} {BRAND_NAME}. Все права защищены.</div>
          <div className="flex gap-4">
            <a href="#" className="hover:text-[var(--ink)]">
              Политика конфиденциальности
            </a>
            <a href="#" className="hover:text-[var(--ink)]">
              Пользовательское соглашение
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
}
