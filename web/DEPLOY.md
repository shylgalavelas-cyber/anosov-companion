# Deploy ANOSOV COMPANION to Vercel

## Prerequisites

- GitHub account (recommended) or Vercel CLI
- OpenAI API key

## Option A — Vercel Dashboard (recommended)

### 1. Push code to GitHub

```bash
cd ~/ANOSOV_COMPANION
git init   # if not a repo yet
git add .
git commit -m "ANOSOV COMPANION Mini App"
git remote add origin https://github.com/YOUR_USER/ANOSOV_COMPANION.git
git push -u origin main
```

### 2. Import project in Vercel

1. Open [https://vercel.com/new](https://vercel.com/new)
2. Click **Import Git Repository**
3. Select **ANOSOV_COMPANION** (or connect GitHub first)
4. On **Configure Project**:
   - **Root Directory** → click **Edit** → set `web` → **Continue**
   - **Framework Preset** → Next.js (auto)
   - **Build Command** → `npm run build` (default)
   - **Output Directory** → leave default (`.next`)

### 3. Environment variables

Before **Deploy**, expand **Environment Variables**:

| Name | Value | Environments |
|------|-------|--------------|
| `OPENAI_API_KEY` | your `sk-...` key | Production, Preview, Development |
| `OPENAI_MODEL` | `gpt-4o-mini` | Production, Preview (optional) |

### 4. Deploy

1. Click **Deploy**
2. Wait until status **Ready**
3. Copy the URL, e.g. `https://anosov-companion-xxx.vercel.app`

### 5. Telegram BotFather

1. [@BotFather](https://t.me/BotFather) → `/mybots` → your bot
2. **Bot Settings** → **Menu Button** → **Configure menu button** → **Open Web App**
3. Paste your Vercel HTTPS URL

---

## Option B — Vercel CLI

```bash
cd ~/ANOSOV_COMPANION/web
npx vercel login
npx vercel link
npx vercel env add OPENAI_API_KEY
npx vercel --prod
```

---

## After deploy

- Test: open `https://YOUR_URL/` in browser
- Test chat: send a message to any character
- If chat fails: **Vercel** → Project → **Settings** → **Environment Variables** → verify `OPENAI_API_KEY`
