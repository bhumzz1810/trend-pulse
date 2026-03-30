import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';

export default function PostCard({ post, index = 0, size = 'normal' }) {
  const isFeatured = size === 'featured';
  const cardRef = useRef(null);
  const mediaRef = useRef(null);
  const animationFrameRef = useRef();
  const lastPointerRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const card = cardRef.current;
    const media = mediaRef.current;
    if (!card || !media) return undefined;

    const supportsHover = window.matchMedia('(hover: hover)').matches;
    const motionReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!supportsHover || motionReduced) return undefined;

    let rect;
    let centerX = 0;
    let centerY = 0;
    let isActive = false;

    const setBounds = () => {
      rect = card.getBoundingClientRect();
      centerX = rect.left + rect.width / 2;
      centerY = rect.top + rect.height / 2;
    };

    const animate = () => {
      if (!isActive) return;
      if (!rect) setBounds();

      const relativeX = lastPointerRef.current.x - centerX;
      const relativeY = lastPointerRef.current.y - centerY;
      const rotateX = Math.max(-8, Math.min(8, -relativeY * 0.022));
      const rotateY = Math.max(-10, Math.min(10, relativeX * 0.022));
      const glowX = 50 + (relativeX / rect.width) * 18;
      const glowY = 42 + (relativeY / rect.height) * 18;

      card.style.transform =
        `perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
      card.style.boxShadow =
        `0 24px 60px rgba(0, 0, 0, 0.3), 0 0 0 1px rgba(255, 255, 255, 0.08), ${-rotateY * 1.8}px ${rotateX * 1.6}px 42px rgba(0, 245, 160, 0.14)`;
      card.style.background =
        `radial-gradient(circle at ${glowX}% ${glowY}%, rgba(255, 255, 255, 0.12), rgba(255, 255, 255, 0.04) 32%, rgba(255, 255, 255, 0.025) 62%), linear-gradient(180deg, rgba(255, 255, 255, 0.07), rgba(255, 255, 255, 0.03))`;

      media.style.transform =
        `translate3d(${relativeX * 0.018}px, ${relativeY * 0.018}px, 34px) scale3d(1.045, 1.045, 1.045)`;

      animationFrameRef.current = window.requestAnimationFrame(animate);
    };

    const handlePointerEnter = (event) => {
      isActive = true;
      setBounds();
      lastPointerRef.current = { x: event.clientX, y: event.clientY };
      card.style.transition = 'transform 0.18s ease, box-shadow 0.18s ease, background 0.18s ease';
      media.style.transition = 'transform 0.18s ease';
      card.style.willChange = 'transform, box-shadow, background';
      media.style.willChange = 'transform';
      animate();
    };

    const handlePointerMove = (event) => {
      lastPointerRef.current = { x: event.clientX, y: event.clientY };
    };

    const handlePointerLeave = () => {
      isActive = false;
      if (animationFrameRef.current) {
        window.cancelAnimationFrame(animationFrameRef.current);
      }

      card.style.transform = '';
      card.style.boxShadow = '';
      card.style.background = '';
      card.style.transition = 'transform 0.45s var(--ease), box-shadow 0.45s var(--ease), background 0.45s var(--ease)';
      card.style.willChange = 'auto';

      media.style.transform = '';
      media.style.transition = 'transform 0.45s var(--ease)';
      media.style.willChange = 'auto';
    };

    const handleResize = () => {
      rect = undefined;
    };

    card.addEventListener('pointerenter', handlePointerEnter);
    card.addEventListener('pointermove', handlePointerMove);
    card.addEventListener('pointerleave', handlePointerLeave);
    window.addEventListener('resize', handleResize);

    return () => {
      isActive = false;
      if (animationFrameRef.current) {
        window.cancelAnimationFrame(animationFrameRef.current);
      }

      card.removeEventListener('pointerenter', handlePointerEnter);
      card.removeEventListener('pointermove', handlePointerMove);
      card.removeEventListener('pointerleave', handlePointerLeave);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <article
      className="reveal post-card-shell"
      itemScope
      itemType="https://schema.org/BlogPosting"
      style={{
        transitionDelay: `${index * 0.07}s`,
      }}
    >
      <meta itemProp="headline" content={post.title} />
      <meta itemProp="datePublished" content={post.dateISO} />
      <meta itemProp="author" content={post.author} />
      <meta itemProp="description" content={post.metaDesc} />
      <meta itemProp="keywords" content={post.tags?.join(', ')} />

      <div
        ref={cardRef}
        className="glass premium-surface post-card"
        style={{
          borderRadius: '20px',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <div
          ref={mediaRef}
          className="post-card-media"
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
          <span className="post-card-emoji" style={{ position: 'relative', zIndex: 1, filter: 'drop-shadow(0 4px 20px rgba(0,0,0,0.4))' }}>{post.emoji}</span>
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

        <div className="post-card-body" style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', flex: 1 }}>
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
              className="post-card-link"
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
      </div>
    </article>
  );
}
