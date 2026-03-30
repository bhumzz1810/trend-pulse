export const SITE_URL = 'https://www.trendpulse.page';
export const SITE_NAME = 'TrendPulse';
export const SITE_TAGLINE = 'Technology, Finance, Design, Growth and Digital Culture';
export const SITE_LOGO = `${SITE_URL}/tp-logo-brand.png`;
export const SITE_ICON = `${SITE_URL}/android-chrome-512x512.png`;
export const SITE_DESCRIPTION =
  'TrendPulse is a modern blog covering technology, finance, design, growth, travel, and digital life with clear, practical stories for curious readers.';
export const DEFAULT_OG_IMAGE = SITE_LOGO;

export const AUTHOR = {
  name: 'Bhumil Parate',
  role: 'Founder, TrendPulse',
  url: `${SITE_URL}/about`,
  image: `${SITE_URL}/author-bhumil-parate.png`,
};

export const DEFAULT_KEYWORDS = [
  'TrendPulse',
  'technology blog',
  'finance blog',
  'growth marketing',
  'digital culture',
  'design trends',
  'creator economy',
  'AI news',
];

function toAbsoluteUrl(pathname = '/') {
  return new URL(pathname, `${SITE_URL}/`).toString();
}

function websiteGraph() {
  return [
    {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      url: `${SITE_URL}/`,
      name: SITE_NAME,
      logo: {
        '@type': 'ImageObject',
        url: SITE_LOGO,
      },
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: SITE_NAME,
      description: SITE_DESCRIPTION,
      potentialAction: {
        '@type': 'SearchAction',
        target: {
          '@type': 'EntryPoint',
          urlTemplate: `${SITE_URL}/blog?q={search_term_string}`,
        },
        'query-input': 'required name=search_term_string',
      },
    },
    {
      '@type': 'Blog',
      '@id': `${SITE_URL}/#blog`,
      url: `${SITE_URL}/blog`,
      name: SITE_NAME,
      description: 'Deep dives, practical guides, and trend analysis across technology, finance, design, and modern digital life.',
      publisher: {
        '@id': `${SITE_URL}/#organization`,
      },
    },
    {
      '@type': 'Person',
      '@id': `${SITE_URL}/#author`,
      name: AUTHOR.name,
      jobTitle: AUTHOR.role,
      url: AUTHOR.url,
      image: AUTHOR.image,
    },
  ];
}

function breadcrumb(items) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function getHomeMeta() {
  return {
    title: `${SITE_NAME} | ${SITE_TAGLINE}`,
    description: SITE_DESCRIPTION,
    canonical: `${SITE_URL}/`,
    url: `${SITE_URL}/`,
    image: DEFAULT_OG_IMAGE,
    ogType: 'website',
    robots: 'index,follow',
    keywords: DEFAULT_KEYWORDS.join(', '),
    ldJson: websiteGraph(),
  };
}

export function getBlogMeta({ searchQuery = '', category = 'All' } = {}) {
  const normalizedQuery = searchQuery.trim();
  const hasScopedResults = Boolean(normalizedQuery) || category !== 'All';
  const title = hasScopedResults
    ? `${SITE_NAME} Search | ${normalizedQuery || category}`
    : `Blog | ${SITE_NAME}`;
  const description = hasScopedResults
    ? `Search results on ${SITE_NAME} for ${normalizedQuery || category}.`
    : 'Browse every TrendPulse article across technology, travel, finance, lifestyle, design, and growth to find your next high-signal read.';

  return {
    title,
    description,
    canonical: `${SITE_URL}/blog`,
    url: `${SITE_URL}/blog`,
    image: DEFAULT_OG_IMAGE,
    ogType: 'website',
    robots: hasScopedResults ? 'noindex,follow' : 'index,follow',
    keywords: DEFAULT_KEYWORDS.join(', '),
    ldJson: [
      {
        '@type': 'CollectionPage',
        '@id': `${SITE_URL}/blog#collection`,
        url: `${SITE_URL}/blog`,
        name: `Blog | ${SITE_NAME}`,
        description: 'Browse the full TrendPulse archive.',
      },
      breadcrumb([
        { name: 'Home', url: `${SITE_URL}/` },
        { name: 'Blog', url: `${SITE_URL}/blog` },
      ]),
    ],
  };
}

export function getAboutMeta() {
  return {
    title: `About | ${SITE_NAME}`,
    description:
      'Meet Bhumil Parate, the founder of TrendPulse, writing about technology, finance, growth, design, and modern digital life.',
    canonical: `${SITE_URL}/about`,
    url: `${SITE_URL}/about`,
    image: AUTHOR.image,
    ogType: 'profile',
    robots: 'index,follow',
    keywords: `${AUTHOR.name}, ${SITE_NAME}, founder, technology writer, finance writer, growth writer`,
    ldJson: [
      {
        '@type': 'ProfilePage',
        '@id': `${SITE_URL}/about#profile`,
        url: `${SITE_URL}/about`,
        name: `About ${AUTHOR.name}`,
        mainEntity: {
          '@type': 'Person',
          name: AUTHOR.name,
          jobTitle: AUTHOR.role,
          url: AUTHOR.url,
          image: AUTHOR.image,
        },
      },
      breadcrumb([
        { name: 'Home', url: `${SITE_URL}/` },
        { name: 'About', url: `${SITE_URL}/about` },
      ]),
    ],
  };
}

export function getPostMeta(post) {
  const postUrl = toAbsoluteUrl(`/blog/${post.slug}`);

  return {
    title: `${post.title} | ${SITE_NAME}`,
    description: post.metaDesc,
    canonical: postUrl,
    url: postUrl,
    image: DEFAULT_OG_IMAGE,
    ogType: 'article',
    robots: 'index,follow',
    keywords: post.tags?.join(', ') || DEFAULT_KEYWORDS.join(', '),
    ldJson: [
      {
        '@type': 'BlogPosting',
        '@id': `${postUrl}#article`,
        headline: post.title,
        description: post.metaDesc,
        datePublished: post.dateISO,
        dateModified: post.dateISO,
        articleSection: post.category,
        wordCount: post.wordCount,
        keywords: post.tags?.join(', '),
        url: postUrl,
        author: {
          '@type': 'Person',
          name: post.author,
          url: AUTHOR.url,
        },
        publisher: {
          '@type': 'Organization',
          name: SITE_NAME,
          url: SITE_URL,
          logo: {
            '@type': 'ImageObject',
            url: SITE_LOGO,
          },
        },
        mainEntityOfPage: postUrl,
      },
      breadcrumb([
        { name: 'Home', url: `${SITE_URL}/` },
        { name: 'Blog', url: `${SITE_URL}/blog` },
        { name: post.title, url: postUrl },
      ]),
    ],
  };
}

export function getNotFoundMeta() {
  return {
    title: `404 | ${SITE_NAME}`,
    description: 'The page you are looking for could not be found on TrendPulse.',
    canonical: `${SITE_URL}/404`,
    url: `${SITE_URL}/404`,
    image: DEFAULT_OG_IMAGE,
    ogType: 'website',
    robots: 'noindex,nofollow',
    keywords: DEFAULT_KEYWORDS.join(', '),
    ldJson: [
      {
        '@type': 'WebPage',
        '@id': `${SITE_URL}/404#page`,
        url: `${SITE_URL}/404`,
        name: `404 | ${SITE_NAME}`,
        description: '404 page for TrendPulse.',
      },
    ],
  };
}
