import { useEffect, useMemo, useRef, useState } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import StarfieldBackground from './components/StarfieldBackground';
import Home from './pages/Home';
import Blog from './pages/Blog';
import About from './pages/About';
import PostPage from './pages/PostPage';
import NotFound from './pages/NotFound';

const FALLBACK_TRENDS = [
  {
    id: 'fallback-ai-agents',
    title: 'AI agents are reshaping search, software, and content workflows.',
    source: 'TrendPulse',
    topic: 'Technology',
    publishedAt: new Date().toISOString(),
  },
  {
    id: 'fallback-digital-wellness',
    title: 'Digital wellness and focus systems are becoming mainstream productivity topics.',
    source: 'TrendPulse',
    topic: 'Lifestyle',
    publishedAt: new Date().toISOString(),
  },
  {
    id: 'fallback-creator-economy',
    title: 'Creator economy tools keep consolidating around distribution and automation.',
    source: 'TrendPulse',
    topic: 'Growth',
    publishedAt: new Date().toISOString(),
  },
];

function formatRelativeTime(publishedAt) {
  const timestamp = Date.parse(publishedAt);
  if (Number.isNaN(timestamp)) return 'Fresh now';

  const diffMinutes = Math.max(1, Math.round((Date.now() - timestamp) / 60000));
  if (diffMinutes < 60) return `${diffMinutes} min ago`;

  const diffHours = Math.round(diffMinutes / 60);
  if (diffHours < 24) return `${diffHours} hr ago`;

  const diffDays = Math.round(diffHours / 24);
  return `${diffDays} day${diffDays === 1 ? '' : 's'} ago`;
}

function NotifBanner({ notif, onClose }) {
  if (!notif) return null;

  return (
    <div className="notif-banner">
      <span className="notif-icon">{notif.topic?.slice(0, 1) || 'T'}</span>
      <div className="notif-text">
        <div className="notif-title">{notif.source || 'TrendPulse'}</div>
        <div style={{ color: 'var(--muted2)', fontSize: '13px' }}>{notif.title}</div>
        <div style={{ color: 'var(--muted)', fontSize: '11px', marginTop: '4px' }}>{notif.relativeTime}</div>
      </div>
      <button className="notif-close" onClick={onClose} aria-label="Close notification">
        X
      </button>
    </div>
  );
}

function Ticker({ items }) {
  const labels = items.slice(0, 8).map((item) => `${(item.topic || 'Trend').toUpperCase()} - ${item.title}`);

  return (
    <div className="ticker-wrap" style={{ position: 'relative', zIndex: 2 }}>
      <div className="ticker-track">
        {[0, 1].map((groupIndex) => (
          <div key={groupIndex} className="ticker-inner" aria-hidden={groupIndex === 1}>
            {labels.map((label, index) => (
              <span key={`${groupIndex}-${label}-${index}`}>
                <span className="dot">*</span> {label}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

function PageWrapper({ children }) {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [pathname]);

  return children;
}

export default function App() {
  const [notif, setNotif] = useState(null);
  const [notifCount, setNotifCount] = useState(0);
  const [notifEnabled, setNotifEnabled] = useState(false);
  const [trendingItems, setTrendingItems] = useState(FALLBACK_TRENDS);
  const currentTrendRef = useRef(null);
  const hasLoadedRef = useRef(false);

  const decoratedTrends = useMemo(
    () =>
      trendingItems.map((item) => ({
        ...item,
        relativeTime: formatRelativeTime(item.publishedAt),
      })),
    [trendingItems]
  );

  useEffect(() => {
    if ('Notification' in window && Notification.permission === 'granted') {
      setNotifEnabled(true);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;

    const fetchTrends = async () => {
      try {
        const response = await fetch('/api/trending', { cache: 'no-store' });
        if (!response.ok) throw new Error(`Trend fetch failed with ${response.status}`);

        const payload = await response.json();
        if (!payload.ok || !payload.items?.length || cancelled) return;

        setTrendingItems(payload.items);

        const nextTrend = payload.items[0];
        if (!nextTrend) return;

        if (!hasLoadedRef.current) {
          currentTrendRef.current = nextTrend.id;
          setNotif({
            ...nextTrend,
            relativeTime: formatRelativeTime(nextTrend.publishedAt),
          });
          hasLoadedRef.current = true;
          return;
        }

        if (nextTrend.id !== currentTrendRef.current) {
          currentTrendRef.current = nextTrend.id;
          setNotifCount((count) => count + 1);
          setNotif({
            ...nextTrend,
            relativeTime: formatRelativeTime(nextTrend.publishedAt),
          });

          if ('Notification' in window && Notification.permission === 'granted' && notifEnabled) {
            new Notification('TrendPulse', {
              body: nextTrend.title,
            });
          }
        }
      } catch {
        if (!hasLoadedRef.current) {
          setNotif({
            ...FALLBACK_TRENDS[0],
            relativeTime: formatRelativeTime(FALLBACK_TRENDS[0].publishedAt),
          });
          currentTrendRef.current = FALLBACK_TRENDS[0].id;
          hasLoadedRef.current = true;
        }
      }
    };

    fetchTrends();
    const intervalId = window.setInterval(fetchTrends, 10 * 60 * 1000);

    return () => {
      cancelled = true;
      window.clearInterval(intervalId);
    };
  }, [notifEnabled]);

  const handleNotifClick = () => {
    if ('Notification' in window && Notification.permission !== 'granted') {
      Notification.requestPermission().then((permission) => {
        if (permission === 'granted') {
          setNotifEnabled(true);
          new Notification('TrendPulse', {
            body: 'Browser trend alerts are now enabled while this site is open.',
          });
        }
      });
    } else if ('Notification' in window && Notification.permission === 'granted') {
      setNotifEnabled(true);
    }

    if (decoratedTrends[0]) {
      setNotif(decoratedTrends[0]);
      setNotifCount(0);
    }
  };

  return (
    <BrowserRouter>
      <StarfieldBackground />
      <NotifBanner notif={notif} onClose={() => setNotif(null)} />
      <Navbar onNotifClick={handleNotifClick} notifCount={notifCount} />

      <div style={{ marginTop: '72px' }}>
        <Ticker items={decoratedTrends.length ? decoratedTrends : FALLBACK_TRENDS} />
      </div>

      <PageWrapper>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/about" element={<About />} />
          <Route path="/blog/:slug" element={<PostPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </PageWrapper>
    </BrowserRouter>
  );
}
