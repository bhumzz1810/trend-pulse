import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer
      style={{
        position: 'relative',
        zIndex: 2,
        borderTop: '1px solid var(--border)',
        padding: '3rem 2rem 2rem',
        background: 'rgba(5,5,16,0.8)',
      }}
    >
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
            gap: '2.5rem',
            marginBottom: '2.5rem',
          }}
        >
          <div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.6rem', letterSpacing: '0.08em', marginBottom: '0.75rem' }}>
              TRENDPULSE
            </div>
            <p style={{ fontSize: '13px', color: 'var(--muted)', lineHeight: 1.7 }}>
              Trend-driven stories for curious minds across technology, finance, lifestyle, design, and growth.
            </p>
          </div>

          <div>
            <p style={{ fontSize: '12px', fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: '1rem' }}>
              Pages
            </p>
            {[
              ['/', 'Home'],
              ['/blog', 'Blog'],
              ['/about', 'About'],
            ].map(([to, label]) => (
              <Link
                key={to}
                to={to}
                style={{ display: 'block', fontSize: '14px', color: 'var(--muted2)', textDecoration: 'none', marginBottom: '0.5rem', transition: 'color 0.2s' }}
                onMouseEnter={(e) => (e.target.style.color = 'var(--accent)')}
                onMouseLeave={(e) => (e.target.style.color = 'var(--muted2)')}
              >
                {label}
              </Link>
            ))}
          </div>

          <div>
            <p style={{ fontSize: '12px', fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: '1rem' }}>
              Topics
            </p>
            {['Technology', 'Travel', 'Finance', 'Lifestyle', 'Design', 'Growth'].map((topic) => (
              <Link
                key={topic}
                to={`/blog?cat=${topic}`}
                style={{ display: 'block', fontSize: '14px', color: 'var(--muted2)', textDecoration: 'none', marginBottom: '0.5rem', transition: 'color 0.2s' }}
                onMouseEnter={(e) => (e.target.style.color = 'var(--accent)')}
                onMouseLeave={(e) => (e.target.style.color = 'var(--muted2)')}
              >
                {topic}
              </Link>
            ))}
          </div>

          <div>
            <p style={{ fontSize: '12px', fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: '1rem' }}>
              Explore
            </p>
            {[
              ['/blog?q=AI%20Agents', 'AI agents'],
              ['/blog?q=Creator%20Economy', 'Creator economy'],
              ['/blog?q=Digital%20Wellness', 'Digital wellness'],
              ['/about#subscribe', 'Newsletter'],
            ].map(([href, label]) => (
              <Link
                key={href}
                to={href}
                style={{ display: 'block', fontSize: '14px', color: 'var(--muted2)', textDecoration: 'none', marginBottom: '0.5rem', transition: 'color 0.2s' }}
                onMouseEnter={(e) => (e.target.style.color = 'var(--accent)')}
                onMouseLeave={(e) => (e.target.style.color = 'var(--muted2)')}
              >
                {label}
              </Link>
            ))}
          </div>
        </div>

        <div
          style={{
            paddingTop: '1.5rem',
            borderTop: '1px solid var(--border)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '0.75rem',
          }}
        >
          <p style={{ fontSize: '12px', color: 'var(--muted)' }}>Copyright 2026 TrendPulse. Built for fast, thoughtful reading.</p>
          <p style={{ fontSize: '12px', color: 'var(--muted)' }}>www.trendpulse.page</p>
        </div>
      </div>
    </footer>
  );
}
