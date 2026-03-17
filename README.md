# Why Did The Market Move?

**Markets explained in 30 seconds.** Live prices, AI-powered explanations, zero jargon.

An open-source fintech web app that answers one simple question: *"Why did the market move today?"* — designed for retail investors, crypto users, and anyone who wants to understand markets without an MBA.

## Features

- **8 assets tracked** — Bitcoin, Ethereum, S&P 500, Nasdaq, Gold, Oil, US Dollar Index, 10Y Treasury
- **Live prices** — Auto-refreshing every 60 seconds via Yahoo Finance
- **AI explanations** — GPT-powered analysis of why each asset moved (with template fallback)
- **"Markets in 30 Seconds"** — Compact overview of all assets at a glance
- **"Biggest Market Shock"** — Highlighted top mover with dramatic visual treatment
- **"Explain Like I'm 15"** — Daily market summary in plain English
- **Shareable cards** — One-tap share to Twitter/X, Telegram, or download as image
- **Mobile-first** — Designed for phones, works everywhere
- **No sign-up** — Just open and read

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 19 + Vite 6 |
| Styling | Tailwind CSS 4 |
| Data | Yahoo Finance API (free, no key) |
| News | Google News RSS (free) + NewsAPI.org (optional) |
| AI | OpenAI API (optional, template fallback) |
| Hosting | Vercel (serverless functions for CORS proxy) |
| Share | Web Share API + html2canvas |

## Quick Start

```bash
# Clone
git clone https://github.com/ssanjass20-collab/why-did-the-market-move.git
cd why-did-the-market-move

# Install
npm install

# Run (starts API server + Vite dev server)
npm run dev

# Open http://localhost:3000
```

The app works with **zero configuration**. All data sources have free fallbacks.

## Environment Variables

Copy `.env.example` to `.env` and optionally add:

| Variable | Required? | Purpose | Free Tier |
|----------|-----------|---------|-----------|
| `OPENAI_API_KEY` | Optional | AI-generated explanations | $5 free credit |
| `OPENAI_MODEL` | Optional | Model selection (default: `gpt-4o-mini`) | — |
| `NEWSAPI_KEY` | Optional | Better news headlines | 100 req/day free |

**Without any keys**, the app still shows:
- ✅ Live prices (Yahoo Finance, no key needed)
- ✅ Real news headlines (Google News RSS, no key needed)
- ✅ Template-based explanations derived from headlines
- ❌ AI-generated explanations (needs `OPENAI_API_KEY`)

## Deploy to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Add environment variables (optional)
vercel env add OPENAI_API_KEY
vercel env add NEWSAPI_KEY

# Deploy to production
vercel --prod
```

Or connect your GitHub repo to [Vercel Dashboard](https://vercel.com/new) for automatic deploys.

### Vercel Environment Variables

In Vercel Dashboard → Settings → Environment Variables, add:

| Key | Value | Environment |
|-----|-------|-------------|
| `OPENAI_API_KEY` | `sk-...` | Production |
| `OPENAI_MODEL` | `gpt-4o-mini` | Production |
| `NEWSAPI_KEY` | `abc123...` | Production |

## Project Structure

```
├── api/                    # Vercel serverless functions
│   ├── yahoo.js            # Yahoo Finance CORS proxy
│   ├── explain.js          # Orchestrator: prices → news → AI → response
│   └── lib/
│       ├── ai.js           # AI explanation generator (OpenAI + template)
│       ├── cache.js        # In-memory TTL cache
│       └── news.js         # News fetcher (Google News + NewsAPI)
├── public/
│   ├── favicon.svg         # App icon
│   └── og-image.svg        # Social media preview image
├── src/
│   ├── components/         # Reusable UI components
│   │   ├── CategoryBadge.jsx
│   │   ├── ConfidenceBadge.jsx
│   │   ├── ELI15Section.jsx
│   │   ├── ErrorState.jsx
│   │   ├── Layout.jsx
│   │   ├── LoadingSkeleton.jsx
│   │   ├── MarketSummaryStrip.jsx
│   │   ├── MoveCard.jsx
│   │   ├── ShareMenu.jsx
│   │   └── ShockCard.jsx
│   ├── data/
│   │   ├── assets.js       # Asset registry (add new assets here)
│   │   └── mockData.js     # Editorial content + fallback explanations
│   ├── hooks/
│   │   ├── useExplanations.js
│   │   └── useMarketData.js
│   ├── pages/
│   │   ├── AboutPage.jsx
│   │   ├── AssetPage.jsx
│   │   └── HomePage.jsx
│   ├── services/
│   │   └── marketData.js   # Client-side data fetching
│   ├── utils/
│   │   ├── helpers.js      # Price formatting utilities
│   │   └── share.js        # Share system (Web Share API, Twitter, Telegram)
│   ├── App.jsx
│   ├── index.css           # Tailwind + custom utilities
│   └── main.jsx
├── .env.example
├── dev-server.js           # Local API server for development
├── vercel.json             # Vercel deployment config
└── vite.config.js
```

## Architecture

```
Browser
  ├── useMarketData()  →  /api/yahoo  →  Yahoo Finance (price data)
  └── useExplanations()  →  /api/explain  →  Orchestrator
                                              ├── Yahoo Finance (prices)
                                              ├── Google News RSS (headlines)
                                              └── OpenAI API (explanations)
                                                  └── Template fallback
```

**Cache strategy:**
- Prices: 1 minute
- News headlines: 10 minutes
- AI explanations: 15 minutes
- Daily summary: 30 minutes

## Adding a New Asset

1. Add entry to `src/data/assets.js`:
```js
{
  id: 'silver',
  symbol: 'SLV',
  name: 'Silver',
  category: 'commodity',
  yahooSymbol: 'SI=F',
}
```

2. Add editorial content to `src/data/mockData.js`:
```js
silver: {
  confidence: 'medium',
  shortWhy: '...',
  whatItMeans: '...',
  eli15: '...',
  // ...
}
```

Everything else adapts automatically.

## Scripts

```bash
npm run dev       # Start API server + Vite dev server
npm run dev:api   # Start only the API server (port 3001)
npm run dev:ui    # Start only the Vite dev server (port 3000)
npm run build     # Production build
npm run preview   # Preview production build locally
```

## License

MIT

---

Built with ❤️ for people who want to understand markets without the jargon.
