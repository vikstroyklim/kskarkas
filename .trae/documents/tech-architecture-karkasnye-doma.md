## 1. Архитектурный дизайн

```mermaid
flowchart LR
  U["Пользователь (браузер)"] --> FE["Frontend (React SPA)"]
  FE --> AS["Статические ассеты (изображения/шрифты)"]
  FE --> DATA["Данные проектов (локальный JSON/TS)"]
  FE --> OPT["Опционально: отправка лидов (без сервера)"]
```

- Модель: статический фронтенд без собственного бэкенда на первом этапе
- Хранение данных: локальные структуры данных (TS/JSON) для проектов и контента
- Отправка заявок: на этапе прототипа — заглушка; в проде — подключаемый адаптер (например, вебхук/CRM) без изменения UI

## 2. Описание технологий
- Frontend: React@18 + TypeScript + vite
- Стили: tailwindcss@3 (utility-first) + CSS variables для темы + локальные utility/компонентные классы
- Роутинг: react-router-dom (если страницы > 1)
- Состояние: локальное состояние React + минимальные утилиты (без тяжёлых стейт-менеджеров)
- Аналитика: подключаемые адаптеры (опционально), без жёсткой привязки в MVP

## 3. Определение маршрутов
| Route | Назначение |
|---|---|
| / | Главная (лендинг) |
| /projects/:slug | Страница проекта |
| /thanks | Страница «Спасибо» после отправки заявки |

## 4. API (если появится бэкенд)
[На текущем этапе отсутствует. Если потребуется: один endpoint для лидов.]

```ts
export type LeadPayload = {
  source: "hero" | "quiz" | "project" | "footer";
  name?: string;
  phone?: string;
  contactMethod?: "phone" | "telegram" | "whatsapp";
  projectSlug?: string;
  packageId?: "base" | "comfort" | "premium";
  quiz?: {
    region?: string;
    area?: string;
    floors?: "1" | "2";
    budget?: string;
    timeline?: string;
  };
};

export type LeadResponse = {
  ok: true;
  leadId: string;
};
```

## 5. Архитектура сервера (если появится)

```mermaid
flowchart TD
  C["Controller: /api/leads"] --> S["Service: LeadService"]
  S --> R["Repository: LeadRepository"]
  R --> D["Storage: CRM/Webhook/DB"]
```

## 6. Модель данных (контент)
### 6.1 Определение моделей

```mermaid
erDiagram
  PROJECT ||--o{ PACKAGE : has
  PROJECT {
    string slug
    string title
    int area
    string[] images
  }
  PACKAGE {
    string id
    string title
    int priceFrom
  }
```

### 6.2 Структура данных (локально)
- `projects`: массив проектов (slug, заголовок, параметры, изображения, комплектации)
- `content`: тексты секций (оффер, гарантии, FAQ, этапы)

## Нефункциональные требования (скорость/SEO/качество)
- Производительность: минимальный JS, code-splitting по маршрутам, lazy-load изображений, критические стили без блокировок
- Изображения: локальная оптимизация (webp/avif), responsive `srcset`, ограничение размеров
- Шрифты: локальный хостинг woff2, `font-display: swap`, ограничение начертаний
- SEO: корректные meta-теги, человекочитаемые URL, структурированные данные (опционально)
- Доступность: контраст, фокус-стили, клавиатурная навигация, aria для интерактивных элементов
