# زكّاها — Zakkaha v2.0

> *"وَقَدْ أَفْلَحَ مَن زَكَّاهَا"* — Surah Ash-Shams 91:9

A complete Islamic spiritual companion app — Quran Khatma tracker, full Adhkar library (morning, evening, protection, ruqyah), AI mentor with fallback chain, challenges, journal, referrals, and Paysky donations.

**Built by [Baytzaki.com](https://baytzaki.com)**

---

## Features

| | Feature | Description |
|---|---|---|
| 🌙 | Arabic / English | Full RTL, language toggle everywhere |
| 📖 | Quran Khatma | 30 juz tracker, 4 reading goals (1 month to 1 year) |
| 📿 | Adhkar | Morning, Evening, After Prayer, Sleep, Protection, Ruqyah — full Arabic text + benefits |
| 🔥 | Streaks & XP | Daily check-in, 5-level progression |
| ⚡ | Challenges | 7 Islamic 30-day character challenges |
| 🔮 | AI Mentor | Ustadh Zakkaha — Anthropic → Groq → Gemini fallback |
| 📜 | Muhasaba Journal | 10 rotating prompts, persistent entries |
| 🔗 | Referral System | Personal code + WhatsApp share |
| ❤️ | Donations | Paysky PayForm — 20% dev / 80% charity |
| 🏅 | Badges | 9 unlockable achievements |
| 📱💻📺 | Responsive | Mobile bottom nav · Desktop sidebar · TV optimized |

---

## Deploy to Vercel (3 steps)

### 1. Push to GitHub
```bash
cd zakkaha
git init
git add .
git commit -m "Zakkaha v2 launch"
git remote add origin https://github.com/YOUR_NAME/zakkaha.git
git push -u origin main
```

### 2. Import in Vercel
[vercel.com](https://vercel.com) → New Project → Import Git Repository → select `zakkaha`

### 3. Add Environment Variables

| Variable | Get it from |
|---|---|
| `ANTHROPIC_API_KEY` | [console.anthropic.com](https://console.anthropic.com) |
| `GROQ_API_KEY` | [console.groq.com](https://console.groq.com) (free) |
| `GEMINI_API_KEY` | [aistudio.google.com/app/apikey](https://aistudio.google.com/app/apikey) (free) |
| `PAYSKY_MERCHANT_ID` | Your Paysky portal |
| `PAYSKY_TERMINAL_ID` | Your Paysky portal |
| `PAYSKY_SECRET_KEY` | Paysky integration team |
| `NEXT_PUBLIC_SITE_URL` | Your Vercel URL |

Click **Deploy** ✅ — every `git push` auto-redeploys.

---

## AI Mentor Fallback Chain
```
User message
  → Claude Sonnet (Anthropic) — best quality
    ↓ if rate limited
  → Llama 3.3 70B (Groq) — free, very fast  
    ↓ if rate limited
  → Gemini 1.5 Flash (Google) — free tier
    ↓ all exhausted
  → "Please wait a few minutes" message
```

---

## Project Structure
```
zakkaha/
├── app/
│   ├── page.js              # Full app (all 7 screens)
│   ├── layout.js
│   ├── globals.css          # Responsive CSS (mobile→TV)
│   └── api/
│       ├── mentor/route.js  # AI fallback chain
│       └── payment/route.js # Paysky HMAC generator
├── lib/
│   ├── adhkar.js            # Full adhkar data (6 categories, 35+ adhkar)
│   ├── quran.js             # 30 juz + khatma goals
│   ├── constants.js         # Challenges, badges, helpers
│   └── i18n.js              # Full EN + AR translations
├── .env.local.example
└── README.md
```

---

*جزاك الله خيرًا*
