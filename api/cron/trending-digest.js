import {
  buildDigestMessage,
  getTrendingHeadlines,
  sendTelegramDigest,
  sendWebhookDigest,
} from '../_lib/trends.js';

export async function GET(request) {
  const authHeader = request.headers.get('authorization');

  if (process.env.CRON_SECRET && authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
    return new Response('Unauthorized', { status: 401 });
  }

  try {
    const items = await getTrendingHeadlines(8);
    const message = buildDigestMessage(items);
    const channels = [];

    const telegramChannel = await sendTelegramDigest(message);
    if (telegramChannel) channels.push(telegramChannel);

    const webhookChannel = await sendWebhookDigest({
      type: 'trendpulse.trending_digest',
      generatedAt: new Date().toISOString(),
      items,
      message,
    });
    if (webhookChannel) channels.push(webhookChannel);

    return Response.json({
      ok: true,
      delivered: channels,
      itemCount: items.length,
      preview: items.slice(0, 5),
      configured: channels.length > 0,
    });
  } catch (error) {
    return Response.json(
      {
        ok: false,
        error: error.message,
      },
      { status: 500 }
    );
  }
}
