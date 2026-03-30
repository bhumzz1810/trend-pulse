import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Navbar({ onNotifClick, notifCount }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { to: '/', label: 'Home' },
    { to: '/blog', label: 'Blog' },
    { to: '/about', label: 'About' },
  ];

  return (
    <nav
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 200,
        padding: '0 2rem',
        background: scrolled ? 'rgba(5,5,16,0.92)' : 'rgba(5,5,16,0.34)',
        borderBottom: scrolled ? '1px solid rgba(255,255,255,0.06)' : '1px solid transparent',
        transition: 'background-color 0.3s cubic-bezier(0.22,1,0.36,1), border-color 0.3s cubic-bezier(0.22,1,0.36,1)',
        display: 'flex',
        alignItems: 'center',
        height: '72px',
      }}
    >
      <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '10px', flex: 1 }}>
        <span
          style={{
            width: 32,
            height: 32,
            borderRadius: '8px',
            background: 'linear-gradient(135deg, #00f5a0, #0066ff)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '14px',
            fontWeight: 700,
            color: '#050510',
          }}
        >
          T
        </span>
        <span
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: '1.5rem',
            letterSpacing: '0.08em',
            color: 'var(--text)',
          }}
        >
          TRENDPULSE
        </span>
      </Link>

      <div className="nav-desktop" style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
        {links.map((link) => (
          <Link key={link.to} to={link.to} style={{ textDecoration: 'none' }}>
            <span
              style={{
                padding: '6px 16px',
                borderRadius: '50px',
                fontSize: '14px',
                fontWeight: 500,
                color: pathname === link.to ? 'var(--accent)' : 'var(--muted2)',
                background: pathname === link.to ? 'rgba(0,245,160,0.08)' : 'transparent',
                border: pathname === link.to ? '1px solid rgba(0,245,160,0.2)' : '1px solid transparent',
                display: 'block',
                transition: 'color 0.2s, background-color 0.2s, border-color 0.2s',
              }}
            >
              {link.label}
            </span>
          </Link>
        ))}

        <button
          onClick={onNotifClick}
          aria-label="Open trend alerts"
          style={{
            marginLeft: '0.75rem',
            position: 'relative',
            background: 'rgba(255,255,255,0.05)',
            border: '1px solid var(--border)',
            borderRadius: '50%',
            width: '40px',
            height: '40px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'background-color 0.2s, border-color 0.2s, color 0.2s, transform 0.2s',
            color: 'var(--muted2)',
            fontSize: '16px',
          }}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M9 18H15M10.5 21H13.5M6 16.5V10.5C6 7.19 8.69 4.5 12 4.5C15.31 4.5 18 7.19 18 10.5V16.5L19.5 18V19.5H4.5V18L6 16.5Z"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          {notifCount > 0 && (
            <span
              style={{
                position: 'absolute',
                top: -2,
                right: -2,
                width: '16px',
                height: '16px',
                borderRadius: '50%',
                background: 'var(--accent3)',
                color: 'white',
                fontSize: '9px',
                fontWeight: 700,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {notifCount}
            </span>
          )}
        </button>

        <Link to="/about#subscribe" style={{ textDecoration: 'none', marginLeft: '0.5rem' }}>
          <button className="btn btn-primary" style={{ padding: '8px 20px', fontSize: '13px' }}>
            Subscribe
          </button>
        </Link>
      </div>

      <button
        className="hamburger"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        style={{
          display: 'none',
          background: 'none',
          border: 'none',
          color: 'var(--text)',
          fontSize: '22px',
          cursor: 'pointer',
        }}
      >
        {menuOpen ? 'X' : '='}
      </button>

      {menuOpen && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            top: '72px',
            background: 'rgba(5,5,16,0.97)',
            zIndex: 190,
            display: 'flex',
            flexDirection: 'column',
            padding: '2rem',
            gap: '0.5rem',
          }}
        >
          {links.map((link) => (
            <Link key={link.to} to={link.to} style={{ textDecoration: 'none' }} onClick={() => setMenuOpen(false)}>
              <span
                style={{
                  display: 'block',
                  padding: '1rem',
                  fontSize: '1.1rem',
                  fontWeight: 600,
                  color: pathname === link.to ? 'var(--accent)' : 'var(--text)',
                  borderBottom: '1px solid var(--border)',
                }}
              >
                {link.label}
              </span>
            </Link>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 640px) {
          .nav-desktop { display: none !important; }
          .hamburger { display: block !important; }
        }
      `}</style>
    </nav>
  );
}
