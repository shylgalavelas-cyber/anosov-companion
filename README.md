# ANOSOV COMPANION

Репозиторий содержит два компонента:

| Папка | Описание |
|-------|----------|
| **`web/`** | Telegram Mini App (Next.js + TypeScript + Tailwind) |
| **корень** | Telegram-бот на Node.js (Telegraf + OpenAI) |

## Telegram Mini App (основной продукт)

Премиальный тёмный интерфейс, 4 персонажа, чат, история, профиль и подписка.

```bash
cd web
cp .env.example .env.local
npm install
npm run dev
```

Подробнее: [web/README.md](web/README.md)

## Telegram-бот

Классический текстовый бот:

```bash
cp .env.example .env
npm install
npm start
```

## Переменные окружения

- **Бот (корень `.env`)**: `TELEGRAM_BOT_TOKEN`, `OPENAI_API_KEY`
- **Mini App (`web/.env.local`)**: `OPENAI_API_KEY`, `OPENAI_MODEL`

Можно использовать один и тот же ключ OpenAI для обоих.
