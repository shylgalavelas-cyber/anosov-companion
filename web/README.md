# ANOSOV COMPANION — Telegram Mini App

Премиальное Telegram Mini App на **Next.js**, **TypeScript** и **Tailwind CSS** с четырьмя AI-персонажами и интеграцией **Telegram Web App SDK**.

## Возможности

- **Главная** — карточки персонажей с аватаром и описанием
- **Чат** — диалог с OpenAI в роли выбранного персонажа
- **История** — сохранённые диалоги (localStorage)
- **Профиль** — данные пользователя из Telegram
- **Premium** — страница подписок

## Персонажи

| ID | Имя | Роль |
|----|-----|------|
| `alex` | Алекс | Honest male friend |
| `natasha` | Наташа | Female emotional companion |
| `psychologist` | Психолог | Professional psychologist |
| `provocateur` | Провокатор | Challenges beliefs |

## Запуск локально

```bash
cd web
cp .env.example .env.local
# Заполните OPENAI_API_KEY
npm install
npm run dev
```

Откройте [http://localhost:3000](http://localhost:3000). Вне Telegram работает демо-режим.

## Подключение к Telegram

1. Создайте бота в [@BotFather](https://t.me/BotFather).
2. `/newapp` или **Bot Settings → Menu Button → Configure Mini App**.
3. Укажите URL развёрнутого приложения (HTTPS), например Vercel.
4. Запустите Mini App из меню бота или кнопки.

### BotFather (пример)

```
/newapp
→ выберите бота
→ название: ANOSOV COMPANION
→ описание и иконка
→ Web App URL: https://your-domain.vercel.app
```

## Деплой (Vercel)

Production build проверен: `npm run build`.

Пошаговая инструкция (клики в Vercel): **[DEPLOY.md](./DEPLOY.md)**

На Vercel добавьте переменные:

- `OPENAI_API_KEY`
- `OPENAI_MODEL` (опционально)

**Root Directory** в Vercel: `web`

## Структура

```
web/src/
├── app/
│   ├── page.tsx              # Home
│   ├── chat/[characterId]/   # Chat
│   ├── history/              # History
│   ├── profile/              # Profile
│   ├── subscription/         # Subscription
│   └── api/chat/             # OpenAI API
├── components/
├── hooks/useTelegram.ts
├── lib/characters.ts
└── providers/TelegramProvider.tsx
```

## Telegram Web App SDK

Используются:

- Скрипт `telegram-web-app.js`
- Пакет `@twa-dev/sdk` (`ready`, `expand`, цвета темы, `initDataUnsafe.user`)

## Связь с ботом

В корне репозитория — Node.js Telegram-бот (`index.js`). Mini App и бот могут использовать один `OPENAI_API_KEY`.
