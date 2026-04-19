import { useMemo, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Phone, MessageCircle, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { BRAND_MARK, BRAND_MARK_SUFFIX, PHONE_DISPLAY, PHONE_HREF } from "@/data/brand";

type NavItem = { id: string; label: string };

const NAV: NavItem[] = [
  { id: "projects", label: "Проекты" },
  { id: "process", label: "Одно окно" },
  { id: "trust", label: "Гарантии" },
  { id: "faq", label: "FAQ" },
  { id: "contacts", label: "Контакты" },
];

function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (!el) return false;
  el.scrollIntoView({ behavior: "smooth", block: "start" });
  return true;
}

export function Header({ onOpenQuiz }: { onOpenQuiz: () => void }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const isHome = location.pathname === "/";
  const actions = useMemo(
    () => ({
      openSection: (id: string) => {
        setMenuOpen(false);
        if (isHome) {
          scrollToSection(id);
          return;
        }
        navigate("/", { replace: false });
        setTimeout(() => scrollToSection(id), 50);
      },
    }),
    [isHome, navigate],
  );

  return (
    <div className="sticky top-0 z-40">
      <div className="relative border-b border-[var(--border)] bg-[var(--bg)]/72 backdrop-blur-xl">
        <div className="absolute inset-0 grain" />
        <Container className="relative flex h-16 items-center justify-between gap-3">
          <Link to="/" className="flex items-baseline gap-2">
            <span className="font-display text-lg tracking-[-0.02em]">{BRAND_MARK}</span>
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-[var(--muted)]">
              {BRAND_MARK_SUFFIX}
            </span>
          </Link>

          <div className="hidden items-center gap-6 lg:flex">
            {NAV.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => actions.openSection(item.id)}
                className="text-sm font-medium text-[var(--muted)] transition hover:text-[var(--ink)]"
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="hidden items-center gap-2 sm:flex">
            <a href={PHONE_HREF}>
              <Button variant="ghost" size="sm" className="rounded-xl">
                <Phone className="h-4 w-4" />
                <span className="hidden md:inline">{PHONE_DISPLAY}</span>
              </Button>
            </a>
            <a href="https://t.me/" target="_blank" rel="noreferrer">
              <Button variant="ghost" size="sm" className="rounded-xl">
                <MessageCircle className="h-4 w-4" />
                <span className="hidden md:inline">Telegram</span>
              </Button>
            </a>
            <Button variant="primary" size="sm" onClick={onOpenQuiz}>
              Подбор за 2 минуты
            </Button>
          </div>

          <div className="flex items-center gap-2 sm:hidden">
            <Button variant="primary" size="sm" onClick={onOpenQuiz}>
              Квиз
            </Button>
            <Button
              variant="secondary"
              size="sm"
              className="rounded-xl px-3"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label="Меню"
            >
              {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </Button>
          </div>
        </Container>
      </div>

      <div
        className={cn(
          "border-b border-[var(--border)] bg-[var(--bg)]/92 backdrop-blur-xl sm:hidden",
          menuOpen ? "block" : "hidden",
        )}
      >
        <Container className="py-4">
          <div className="flex flex-col gap-1">
            {NAV.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => actions.openSection(item.id)}
                className="rounded-xl px-3 py-3 text-left text-sm font-medium text-[var(--ink)] hover:bg-black/5 dark:hover:bg-white/5"
              >
                {item.label}
              </button>
            ))}
            <a
              href={PHONE_HREF}
              className="rounded-xl px-3 py-3 text-left text-sm font-medium text-[var(--ink)] hover:bg-black/5 dark:hover:bg-white/5"
            >
              {PHONE_DISPLAY}
            </a>
            <a
              href="https://t.me/"
              target="_blank"
              rel="noreferrer"
              className="rounded-xl px-3 py-3 text-left text-sm font-medium text-[var(--ink)] hover:bg-black/5 dark:hover:bg-white/5"
            >
              Telegram
            </a>
          </div>
        </Container>
      </div>
    </div>
  );
}
