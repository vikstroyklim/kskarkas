import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, ClipboardCheck, Hammer, ShieldCheck } from "lucide-react";
import { AccordionItem } from "@/components/Accordion";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { ContactCard, LocationCard, ProcessCard, TrustCard } from "@/components/HomeBlocks";
import { HomeHero } from "@/components/HomeHero";
import { LeadForm } from "@/components/LeadForm";
import { Modal } from "@/components/Modal";
import { ProjectsSection } from "@/components/ProjectsSection";
import { Quiz } from "@/components/Quiz";
import { SectionHeader } from "@/components/SectionHeader";
import { StickyCtaBar } from "@/components/StickyCtaBar";
import { PHONE_DISPLAY, PHONE_HREF } from "@/data/brand";
import { imageUrl } from "@/utils/image";

export default function Home() {
  const [quizOpen, setQuizOpen] = useState(false);
  const navigate = useNavigate();

  const heroImage = useMemo(
    () =>
      imageUrl(
        "photorealistic modern Scandinavian frame house, warm interior lights, evening, snowy landscape, architectural photography, high detail, no people",
        "landscape_16_9",
      ),
    [],
  );

  const cases = useMemo(
    () => [
      {
        title: "Дом 118 м² • ЦФО",
        desc: "Смету утвердили на старте. Сроки выдержали, допработы согласовывали заранее.",
        img: imageUrl(
          "photorealistic frame house construction site in Russia, finished facade, winter, documentary architectural photo, high detail, no people",
          "landscape_16_9",
        ),
      },
      {
        title: "Дом 92 м² • МО",
        desc: "Утепление и узлы проверяли на каждом этапе. В доме тепло даже в -25.",
        img: imageUrl(
          "photorealistic modern frame house in Russia, close-up facade detail, wood texture, window corner, architectural photography, high detail, no people",
          "landscape_16_9",
        ),
      },
      {
        title: "Дом 134 м² • СЗФО",
        desc: "Двойной свет, много остекления. Под ключ — зафиксировали комплектацию и сделали без срывов.",
        img: imageUrl(
          "photorealistic modern two-storey frame house in Russia, large glazing, terrace, winter morning sun, architectural photography, high detail, no people",
          "landscape_16_9",
        ),
      },
    ],
    [],
  );

  const locations = useMemo(
    () => [
      {
        kind: "Выставка",
        title: "Выставка домов",
        address: "Москва, выставочная площадка (укажите адрес/ориентир).",
        hours: "Ежедневно 10:00–19:00",
        note: "Можно посмотреть готовые решения и материалы. Запись — по телефону.",
        mapHref: "https://yandex.ru/maps/",
      },
      {
        kind: "Офис",
        title: "Офис продаж",
        address: "Москва, офис (укажите адрес).",
        hours: "Пн–Сб 9:00–19:00",
        note: "Консультация, подбор проекта, обсуждение комплектации и сметы.",
        mapHref: "https://yandex.ru/maps/",
      },
    ],
    [],
  );

  return (
    <div className="relative pb-24 sm:pb-0">
      <Header onOpenQuiz={() => setQuizOpen(true)} />

      <main className="relative">
        <HomeHero
          heroImage={heroImage}
          onOpenQuiz={() => setQuizOpen(true)}
          onScrollProjects={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
        />

        <ProjectsSection onOpenQuiz={() => setQuizOpen(true)} />

        <section id="process" className="mt-16 border-t border-[var(--border)] pt-14 sm:mt-24 sm:pt-20">
          <Container>
            <SectionHeader
              eyebrow="Одно окно"
              title="Комплексное решение: от участка до чистовой отделки"
              description="Закрываем весь цикл работ и держим границы ответственности: комплектация, сроки, приемка и гарантия."
            />

            <div className="mt-10 grid gap-4 lg:grid-cols-3">
              <ProcessCard
                step="01"
                title="Участок, проект, документы"
                items={["Помощь с подбором/проверкой участка", "Подбор проекта и адаптация", "Поддержка по ипотеке и документам"]}
              />
              <ProcessCard
                step="02"
                title="Тёплый контур"
                items={["Фундамент под участок", "Каркас и утепление", "Кровля, окна, герметизация узлов"]}
              />
              <ProcessCard
                step="03"
                title="Инженерия и отделка"
                items={["Электрика/сантехника/отопление", "Чистовая отделка по пакету", "Приемка и гарантия"]}
              />
            </div>
          </Container>
        </section>

        <section id="trust" className="mt-16 border-t border-[var(--border)] pt-14 sm:mt-24 sm:pt-20">
          <Container>
            <SectionHeader
              eyebrow="Доверие"
              title="Три вещи, которые держат конверсию: договор, фото, понятная комплектация"
              description="Мы собираем решение из блоков, которые снимают возражения: цифры, факты, материалы, кейсы."
            />

            <div className="mt-10 grid gap-4 lg:grid-cols-3">
              <TrustCard
                icon={<ShieldCheck className="h-5 w-5" />}
                title="Договор и гарантия"
                desc="Сроки и этапы фиксируем. Гарантии прописываем — без «устных обещаний»."
              />
              <TrustCard
                icon={<ClipboardCheck className="h-5 w-5" />}
                title="Фиксированная смета"
                desc="Комплектация по уровням. Допы — только по согласованию, заранее и письменно."
              />
              <TrustCard
                icon={<Hammer className="h-5 w-5" />}
                title="Контроль качества"
                desc="Узлы и материалы проверяем на этапах. Фотоотчёты — как нормальный рабочий процесс."
              />
            </div>
          </Container>
        </section>

        <section className="mt-16 border-t border-[var(--border)] pt-14 sm:mt-24 sm:pt-20">
          <Container>
            <div className="grid gap-10 lg:grid-cols-[1fr_0.95fr] lg:items-start">
              <div>
                <SectionHeader
                  eyebrow="Каталог"
                  title="Получите полный каталог проектов и комплектаций"
                  description="PDF с планировками, ориентиром по смете и вариантами комплектации — пришлём удобным способом."
                />

                <div className="mt-8 grid gap-3 text-[15px] leading-6 text-[var(--muted)]">
                  <div className="flex items-start gap-2">
                    <span className="mt-2 h-1 w-1 rounded-full bg-[var(--wood)]" />
                    <div>Подборка проектов под разные площади и этажность</div>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="mt-2 h-1 w-1 rounded-full bg-[var(--wood)]" />
                    <div>Сравнение комплектаций и что входит в каждую</div>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="mt-2 h-1 w-1 rounded-full bg-[var(--wood)]" />
                    <div>Чек-лист вопросов перед подписанием договора</div>
                  </div>
                </div>
              </div>

              <LeadForm
                source="leadmagnet"
                headline="Скачать каталог"
                onSuccess={(leadId) => navigate(`/thanks?lead=${encodeURIComponent(leadId)}`)}
              />
            </div>
          </Container>
        </section>

        <section className="mt-16 border-t border-[var(--border)] pt-14 sm:mt-24 sm:pt-20">
          <Container>
            <SectionHeader
              eyebrow="Кейсы"
              title="Реальные истории, которые читают до кнопки «Оставить заявку»"
              description="Коротко и по делу: что построили, сколько заняло, почему людям было спокойно."
            />

            <div className="mt-10 grid gap-4 lg:grid-cols-3">
              {cases.map((c) => (
                <div
                  key={c.title}
                  className="overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--panel)] shadow-[0_18px_44px_rgba(14,15,18,.10)]"
                >
                  <div className="relative aspect-[16/10]">
                    <img src={c.img} alt={c.title} className="h-full w-full object-cover" loading="lazy" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4">
                      <div className="font-display text-2xl leading-none text-white">{c.title}</div>
                    </div>
                  </div>
                  <div className="p-5 text-[15px] leading-6 text-[var(--muted)]">{c.desc}</div>
                </div>
              ))}
            </div>

            <div className="mt-10 rounded-3xl border border-[var(--border)] bg-[var(--panel)] p-6 sm:p-8">
              <div className="grid gap-6 lg:grid-cols-[1fr_0.95fr] lg:items-center">
                <div>
                  <div className="font-display text-3xl leading-[1.05] tracking-[-0.02em]">
                    Хотите подбор проектов под участок?
                  </div>
                  <div className="mt-3 text-[15px] leading-6 text-[var(--muted)]">
                    Пройдите квиз: регион, площадь, этажность, бюджет, сроки. Мы вернёмся с подбором и сметой.
                  </div>
                </div>
                <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
                  <Button variant="primary" size="lg" onClick={() => setQuizOpen(true)}>
                    Пройти квиз
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                  <a href={PHONE_HREF} className="sm:self-center">
                    <Button variant="secondary" size="lg">
                      Позвонить
                    </Button>
                  </a>
                </div>
              </div>
            </div>
          </Container>
        </section>

        <section id="faq" className="mt-16 border-t border-[var(--border)] pt-14 sm:mt-24 sm:pt-20">
          <Container>
            <SectionHeader
              eyebrow="FAQ"
              title="Частые вопросы — и ответы, которые снимают сомнения"
              description="Коротко, как в договоре: что будет, чего не будет и где границы ответственности."
            />

            <div className="mt-10 grid gap-4">
              <AccordionItem title="Почему каркас — это надолго?">
                Каркасный дом служит десятилетиями при правильных узлах, защите от влаги и качественном утеплении. Мы
                уделяем внимание пароизоляции, герметизации, вентзазорам и контролю материалов на этапах.
              </AccordionItem>
              <AccordionItem title="Будут ли доплаты «по ходу стройки»?">
                Базовая комплектация фиксируется. Допработы появляются только если вы меняете исходные решения (например,
                добавляете опции). Тогда согласуем заранее и письменно — без неожиданностей на финале.
              </AccordionItem>
              <AccordionItem title="Дом будет тёплым зимой?">
                Да, при правильно подобранной толщине утепления и узлах без мостиков холода. Мы подбираем решения под ваш
                регион и назначение дома (дача/ПМЖ).
              </AccordionItem>
              <AccordionItem title="Сколько занимает строительство?">
                В среднем 8–16 недель в зависимости от проекта и комплектации. Сроки фиксируем в договоре и привязываем к
                этапам работ.
              </AccordionItem>
            </div>
          </Container>
        </section>

        <section id="contacts" className="mt-16 border-t border-[var(--border)] pt-14 sm:mt-24 sm:pt-20">
          <Container>
            <div className="grid gap-10 lg:grid-cols-[1fr_0.95fr] lg:items-start">
              <div>
                <SectionHeader
                  eyebrow="Контакты"
                  title="Свяжитесь удобным способом или приезжайте на выставку"
                  description="Оставьте телефон — уточним детали и подготовим подбор. Если хотите посмотреть решения вживую — выберите точку ниже."
                />

                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  <ContactCard title="Телефон" value={PHONE_DISPLAY} href={PHONE_HREF} />
                  <ContactCard title="Telegram" value="@yourcompany" href="https://t.me/" />
                  <ContactCard title="Email" value="hello@example.ru" href="mailto:hello@example.ru" />
                  <ContactCard title="Режим работы" value="Пн–Сб 9:00–19:00" />
                </div>

                <div className="mt-10">
                  <div className="font-display text-2xl leading-tight">Офисы и выставки</div>
                  <div className="mt-3 text-[15px] leading-6 text-[var(--muted)]">
                    На выставке можно посмотреть материалы и варианты комплектации. В офисе — обсудить смету и проект.
                  </div>
                  <div className="mt-6 grid gap-4 sm:grid-cols-2">
                    {locations.map((x) => (
                      <LocationCard
                        key={`${x.kind}-${x.title}`}
                        kind={x.kind}
                        title={x.title}
                        address={x.address}
                        hours={x.hours}
                        note={x.note}
                        mapHref={x.mapHref}
                      />
                    ))}
                  </div>
                </div>
              </div>

              <LeadForm
                source="footer"
                headline="Бесплатная консультация и смета"
                onSuccess={(leadId) => navigate(`/thanks?lead=${encodeURIComponent(leadId)}`)}
                className="lg:sticky lg:top-24"
              />
            </div>
          </Container>
        </section>

        <div className="mt-16 sm:mt-24">
          <Footer />
        </div>
      </main>

      <StickyCtaBar onOpenQuiz={() => setQuizOpen(true)} />

      <Modal open={quizOpen} title="Подбор дома" onClose={() => setQuizOpen(false)}>
        <Quiz
          onDone={(leadId) => {
            setQuizOpen(false);
            navigate(`/thanks?lead=${encodeURIComponent(leadId)}`);
          }}
        />
      </Modal>
    </div>
  );
}
