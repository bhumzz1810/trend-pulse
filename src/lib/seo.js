function upsertMeta(selector, attributes, content) {
  let element = document.head.querySelector(selector);

  if (!element) {
    element = document.createElement('meta');
    Object.entries(attributes).forEach(([key, value]) => element.setAttribute(key, value));
    document.head.appendChild(element);
  }

  element.setAttribute('content', content);
}

function upsertCanonical(href) {
  let canonical = document.head.querySelector('link[rel="canonical"]');

  if (!canonical) {
    canonical = document.createElement('link');
    canonical.setAttribute('rel', 'canonical');
    document.head.appendChild(canonical);
  }

  canonical.setAttribute('href', href);
}

export function applySeo(meta) {
  document.title = meta.title;

  upsertMeta('meta[name="description"]', { name: 'description' }, meta.description);
  upsertMeta('meta[name="author"]', { name: 'author' }, meta.author || 'Bhumil Parate');
  upsertMeta('meta[name="robots"]', { name: 'robots' }, meta.robots || 'index,follow');
  upsertMeta('meta[name="keywords"]', { name: 'keywords' }, meta.keywords || '');

  upsertMeta('meta[property="og:type"]', { property: 'og:type' }, meta.ogType || 'website');
  upsertMeta('meta[property="og:site_name"]', { property: 'og:site_name' }, meta.siteName || 'TrendPulse');
  upsertMeta('meta[property="og:title"]', { property: 'og:title' }, meta.title);
  upsertMeta('meta[property="og:description"]', { property: 'og:description' }, meta.description);
  upsertMeta('meta[property="og:url"]', { property: 'og:url' }, meta.url);
  upsertMeta('meta[property="og:image"]', { property: 'og:image' }, meta.image);

  upsertMeta('meta[name="twitter:card"]', { name: 'twitter:card' }, 'summary_large_image');
  upsertMeta('meta[name="twitter:title"]', { name: 'twitter:title' }, meta.title);
  upsertMeta('meta[name="twitter:description"]', { name: 'twitter:description' }, meta.description);
  upsertMeta('meta[name="twitter:image"]', { name: 'twitter:image' }, meta.image);

  upsertCanonical(meta.canonical);

  let ld = document.getElementById('route-seo-jsonld');
  if (!ld) {
    ld = document.createElement('script');
    ld.id = 'route-seo-jsonld';
    ld.type = 'application/ld+json';
    document.head.appendChild(ld);
  }

  const jsonLd = Array.isArray(meta.ldJson)
    ? { '@context': 'https://schema.org', '@graph': meta.ldJson }
    : meta.ldJson;

  ld.textContent = JSON.stringify(jsonLd);
}
