import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getNotFoundMeta } from '../data/site';
import { applySeo } from '../lib/seo';

export default function NotFound() {
  useEffect(() => {
    applySeo(getNotFoundMeta());
  }, []);

  return (
    <div
      style={{
        minHeight: '80vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: '2rem',
        position: 'relative',
        zIndex: 2,
      }}
    >
      <div style={{ fontFamily: 'var(--font-display)', fontSize: '8rem', opacity: 0.2 }}>404</div>
      <p style={{ color: 'var(--muted)', marginBottom: '2rem' }}>This page does not exist.</p>
      <Link to="/" className="btn btn-primary" style={{ textDecoration: 'none' }}>
        Go Home
      </Link>
    </div>
  );
}
