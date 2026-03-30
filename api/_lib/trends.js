const GOOGLE_NEWS_FEEDS = [
  {
    topic: 'Technology',
    url: 'https://news.google.com/rss/headlines/section/topic/TECHNOLOGY?hl=en-US&gl=US&ceid=US:en',
  },
  {
    topic: 'Business',
    url: 'https://news.google.com/rss/headlines/section/topic/BUSINESS?hl=en-US&gl=US&ceid=US:en',
  },
  {
    topic: 'World',
    url: 'https://news.google.com/rss/headlines/section/topic/WORLD?hl=en-US&gl=US&ceid=US:en',
  },
  {
    topic: 'TrendPulse',
    url: 'https://news.google.com/rss/search?q=technology%20OR%20finance%20OR%20creator%20economy%20when%3A1d&hl=en-US&gl=US&ceid=US%3Aen',
  },
];

function decodeXml(value = '') {
  return value
    .replaceAll('&amp;', '&')
    .replaceAll('&quot;', '"')
    .replaceAll('&#39;', "'")
    .replaceAll('&apos;', "'")
    .replaceAll('&lt;', '<')
    .replaceAll('&gt;', '>')
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .trim();
}

function extractTag(block, tagName) {
  const match = block.match(new RegExp(`<${tagName}[^>]*>([\\s\\S]*?)<\\/${tagName}>`, 'i'));
  return decodeXml(match?.[1] || '');
}

function stripHtml(value = '') {
  return decodeXml(value.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ')).trim();
}

function parseItems(xml, topic) {
  const items = [...xml.matchAll(/<item>([\s\S]*?)<\/item>/gi)];

  return items.map((match) => {
    const block = match[1];
    const title = stripHtml(extractTag(block, 'title'));
    const link = stripHtml(extractTag(block, 'link'));
    const source = stripHtml(extractTag(block, 'source')) || topic;
    const publishedAt = stripHtml(extractTag(block, 'pubDate'));
    const description = stripHtml(extractTag(block, 'description'));

    return {
      id: `${topic}:${title}`.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      title,
      link,
      source,
      topic,
      description,
      publishedAt,
      timestamp: Date.parse(publishedAt) || Date.now(),
    };
  });
}

export async function getTrendingHeadlines(limit = 12) {
  const feedResponses = await Promise.all(
    GOOGLE_NEWS_FEEDS.map(async (feed) => {
      const response = await fetch(feed.url, {
        headers: {
          'user-agent': 'TrendPulseBot/1.0 (+https://www.trendpulse.page)',
        },
      });

      if (!response.ok) {
        throw new Error(`Failed to fetch ${feed.topic} feed: ${response.status}`);
      }

      const xml = await response.text();
      return parseItems(xml, feed.topic);
    })
  );

  const deduped = new Map();

  feedResponses.flat().forEach((item) => {
    const key = `${item.title}|${item.source}`.toLowerCase();
    if (!deduped.has(key)) deduped.set(key, item);
  });

  return [...deduped.values()]
    .sort((a, b) => b.timestamp - a.timestamp)
    .slice(0, limit);
}

export function buildDigestMessage(items) {
  const lines = items.slice(0, 5).map((item, index) => `${index + 1}. ${item.title} (${item.source})`);
  return [`TrendPulse trending digest`, '', ...lines].join('\n');
}

export async function sendTelegramDigest(message) {
  const token = process.env.TRENDPULSE_TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TRENDPULSE_TELEGRAM_CHAT_ID;

  if (!token || !chatId) return null;

  const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({
      chat_id: chatId,
      text: message,
      disable_web_page_preview: true,
    }),
  });

  if (!response.ok) {
    throw new Error(`Telegram alert failed with ${response.status}`);
  }

  return 'telegram';
}

export async function sendWebhookDigest(payload) {
  const webhookUrl = process.env.TRENDPULSE_ALERT_WEBHOOK_URL;

  if (!webhookUrl) return null;

  const response = await fetch(webhookUrl, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error(`Webhook alert failed with ${response.status}`);
  }

  return 'webhook';
}
