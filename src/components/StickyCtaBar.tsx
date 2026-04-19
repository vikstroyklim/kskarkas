import { MessageCircle, Phone, Sparkles } from "lucide-react";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { PHONE_HREF } from "@/data/brand";

export function StickyCtaBar({ onOpenQuiz }: { onOpenQuiz: () => void }) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[var(--border)] bg-[var(--bg)]/82 backdrop-blur-xl sm:hidden">
      <Container className="py-3">
        <div className="grid grid-cols-3 gap-2">
          <a href={PHONE_HREF}>
            <Button variant="secondary" size="sm" className="h-12 w-full rounded-xl">
              <Phone className="h-4 w-4" />
              Звонок
            </Button>
          </a>
          <a href="https://t.me/" target="_blank" rel="noreferrer">
            <Button variant="secondary" size="sm" className="h-12 w-full rounded-xl">
              <MessageCircle className="h-4 w-4" />
              Telegram
            </Button>
          </a>
          <Button variant="primary" size="sm" className="h-12 w-full rounded-xl" onClick={onOpenQuiz}>
            <Sparkles className="h-4 w-4" />
            Квиз
          </Button>
        </div>
      </Container>
    </div>
  );
}
