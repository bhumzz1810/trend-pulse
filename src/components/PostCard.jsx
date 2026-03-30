import { Link } from 'react-router-dom';

export default function PostCard({ post, index = 0, size = 'normal' }) {
  const isFeatured = size === 'featured';

  return (
    <article
      className="reveal glass post-card"
      itemScope
      itemType="https://schema.org/BlogPosting"
      style={{
        borderRadius: '20px',
        overflow: 'hidden',
        animationDelay: `${index * 0.07}s`,
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <meta itemProp="headline" content={post.title} />
      <meta itemProp="datePublished" content={post.dateISO} />
      <meta itemProp="author" content={post.author} />
      <meta itemProp="description" content={post.metaDesc} />
      <meta itemProp="keywords" content={post.tags?.join(', ')} />

      <div
        style={{
          height: isFeatured ? '200px' : '160px',
          background: post.gradient,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: isFeatured ? '4rem' : '3rem',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.2)' }} />
        <span style={{ position: 'relative', zIndex: 1, filter: 'drop-shadow(0 4px 20px rgba(0,0,0,0.4))' }}>{post.emoji}</span>
        <span
          className="tag post-card-tag"
          style={{
            position: 'absolute',
            top: 12,
            left: 12,
            zIndex: 2,
            color: post.categoryColor,
            border: `1px solid ${post.categoryColor}33`,
          }}
        >
          {post.category}
        </span>
      </div>

      <div style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', flex: 1 }}>
        <h2
          itemProp="name"
          style={{
            fontFamily: 'var(--font-body)',
            fontWeight: 700,
            fontSize: isFeatured ? '1.1rem' : '1rem',
            lineHeight: 1.4,
            color: 'var(--text)',
            marginBottom: '0.6rem',
          }}
        >
          {post.title}
        </h2>

        <p style={{ fontSize: '0.83rem', color: 'var(--muted2)', lineHeight: 1.65, flex: 1, marginBottom: '1rem' }}>{post.excerpt}</p>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 'auto' }}>
          <div style={{ fontSize: '11px', color: 'var(--muted)', display: 'flex', gap: '8px', alignItems: 'center' }}>
            <time dateTime={post.dateISO}>{post.date}</time>
            <span>|</span>
            <span>{post.readTime}</span>
          </div>
          <Link
            to={`/blog/${post.slug}`}
            style={{
              fontSize: '12px',
              fontWeight: 600,
              color: 'var(--accent)',
              textDecoration: 'none',
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
            }}
          >
            Read more
          </Link>
        </div>
      </div>
    </article>
  );
}
