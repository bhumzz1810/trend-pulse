# TrendPulse.page

A premium React + Vite editorial site for publishing trend analysis on `https://www.trendpulse.page`.

## Stack

- React 18
- Vite 5
- React Router
- Static article data plus Vercel functions for trend feeds

## Local development

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
```

The build now:

- generates prerendered HTML for `/`, `/blog`, `/about`, `/404`, and every post route
- regenerates `dist/sitemap.xml`
- generates `dist/rss.xml`

## Publishing workflow

When a new story is ready:

1. Add the card metadata in `src/data/posts.js`.
2. Add the long-form article body in `src/pages/PostPage.jsx` inside `fullContent`.
3. Run `npm run build`.
4. Deploy.

You no longer need to manually edit the sitemap after each post because it is generated from the post data during the build.

## SEO foundations included

- route-specific prerendered HTML
- canonical URLs
- Open Graph and Twitter metadata
- JSON-LD structured data
- RSS feed generation
- sitemap generation
- proper 404 page output with `noindex`

## Trend alerts

The site now includes:

- `api/trending.js` for fresh headline polling from Google News RSS
- `api/cron/trending-digest.js` for scheduled digests on Vercel Cron

Optional environment variables:

- `CRON_SECRET` to secure the cron endpoint
- `TRENDPULSE_TELEGRAM_BOT_TOKEN` and `TRENDPULSE_TELEGRAM_CHAT_ID` for Telegram alerts
- `TRENDPULSE_ALERT_WEBHOOK_URL` for a webhook-based alert target

## Files you will edit most often

- `src/data/posts.js`
- `src/pages/PostPage.jsx`
- `src/data/site.js`
- `api/_lib/trends.js`
- `vercel.json`
