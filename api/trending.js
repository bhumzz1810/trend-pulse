import { getTrendingHeadlines } from './_lib/trends.js';

export async function GET() {
  try {
    const items = await getTrendingHeadlines();

    return Response.json({
      ok: true,
      updatedAt: new Date().toISOString(),
      items,
    });
  } catch (error) {
    return Response.json(
      {
        ok: false,
        error: error.message,
        items: [],
      },
      { status: 500 }
    );
  }
}
