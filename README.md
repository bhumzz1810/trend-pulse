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

## Newsletter setup

The subscribe forms on the Home and About pages now post to `api/subscribe.js`, which is wired for Google Sheets + Gmail SMTP.

To make subscriptions work in production:

1. Create a Google Sheet where you want subscribers stored.
2. In Google Cloud:
   - create or choose a project
   - enable the Google Sheets API
   - create a service account
   - generate a JSON key
3. Share the Google Sheet with the service account email as an editor.
4. In your Gmail or Google Workspace account:
   - enable 2-step verification
   - create a Google app password for mail
5. In Vercel, add these environment variables:
   - `GOOGLE_SHEETS_CLIENT_EMAIL`
   - `GOOGLE_SHEETS_PRIVATE_KEY`
   - `GOOGLE_SHEETS_SPREADSHEET_ID`
   - `GOOGLE_SHEETS_SHEET_NAME` (optional, defaults to `Subscribers`)
   - `GMAIL_SMTP_USER`
   - `GMAIL_SMTP_APP_PASSWORD`
   - `NEWSLETTER_NOTIFICATION_TO` (optional, defaults to the Gmail sender)
   - `NEWSLETTER_FROM_NAME` (optional, defaults to `TrendPulse`)
   - `SITE_URL` set to `https://www.trendpulse.page`
6. Redeploy the project.

After that, the website forms will:

- validate email addresses client-side
- submit to your Vercel function
- create the worksheet automatically if it does not exist
- save subscribers to Google Sheets
- send you a notification email
- send the subscriber a welcome email
- show success and error states on the page

You can copy `.env.example` to `.env.local` for local testing.

## Files you will edit most often

- `src/data/posts.js`
- `src/pages/PostPage.jsx`
- `src/data/site.js`
- `api/_lib/trends.js`
- `vercel.json`
