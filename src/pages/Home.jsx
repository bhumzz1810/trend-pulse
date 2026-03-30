import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useScrollReveal } from '../hooks/useScrollReveal';
import PostCard from '../components/PostCard';
import { posts, trendingTopics } from '../data/posts';
import { getHomeMeta } from '../data/site';
import { applySeo } from '../lib/seo';

function AnimatedWord({ word, delay = 0 }) {
  return (
    <span
      style={{
        display: 'inline-block',
        animation: `fadeUp 0.7s ${delay}s cubic-bezier(0.22,1,0.36,1) both`,
      }}
    >
      {word}{' '}
    </span>
  );
}

function StatCounter({ value, label, color }) {
  return (
    <div className="reveal" style={{ textAlign: 'center' }}>
      <div
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(2.5rem,5vw,4rem)',
          letterSpacing: '0.05em',
          color: color || 'var(--accent)',
          lineHeight: 1,
          textShadow: `0 0 40px ${color || 'rgba(0,245,160,0.4)'}`,
        }}
      >
        {value}
      </div>
      <div style={{ fontSize: '12px', color: 'var(--muted)', letterSpacing: '0.15em', textTransform: 'uppercase', marginTop: '6px' }}>
        {label}
      </div>
    </div>
  );
}

export default function Home() {
  useScrollReveal();

  useEffect(() => {
    applySeo(getHomeMeta());
  }, []);

  const featured = posts.filter((post) => post.featured);
  const rest = posts.filter((post) => !post.featured);

  return (
    <main style={{ position: 'relative', zIndex: 2 }}>
      <section
        style={{
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          padding: '8rem 2rem 4rem',
        }}
      >
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            background: 'rgba(0,245,160,0.08)',
            border: '1px solid rgba(0,245,160,0.2)',
            borderRadius: '50px',
            padding: '6px 16px',
            marginBottom: '2rem',
            animation: 'fadeIn 0.5s ease both',
          }}
        >
          <span style={{ width: '7px', height: '7px', borderRadius: '50%', background: 'var(--accent)', boxShadow: '0 0 12px rgba(0,245,160,0.45)' }} />
          <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--accent)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
            Tracking the ideas shaping 2026
          </span>
        </div>

        <h1
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(4rem,12vw,10rem)',
            lineHeight: 0.95,
            letterSpacing: '0.03em',
            marginBottom: '1.5rem',
          }}
        >
          <div>
            {['FOLLOW', 'WHAT'].map((word, index) => (
              <AnimatedWord key={word} word={word} delay={index * 0.1} />
            ))}
          </div>
          <div
            style={{
              background: 'linear-gradient(135deg, var(--accent), var(--accent2))',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            {['MATTERS'].map((word, index) => (
              <AnimatedWord key={word} word={word} delay={0.25 + index * 0.1} />
            ))}
          </div>
        </h1>

        <p
          style={{
            maxWidth: '620px',
            fontSize: 'clamp(1rem,2.5vw,1.15rem)',
            color: 'var(--muted2)',
            lineHeight: 1.75,
            marginBottom: '2.5rem',
            animation: 'fadeUp 0.7s 0.4s var(--ease) both',
          }}
        >
          TrendPulse covers technology, finance, design, growth, travel, and digital culture with practical writing for readers
          who want signal over noise.
        </p>

        <div
          style={{
            display: 'flex',
            gap: '1rem',
            flexWrap: 'wrap',
            justifyContent: 'center',
            animation: 'fadeUp 0.7s 0.5s var(--ease) both',
          }}
        >
          <Link to="/blog" style={{ textDecoration: 'none' }}>
            <button className="btn btn-primary">Explore stories</button>
          </Link>
          <Link to="/about" style={{ textDecoration: 'none' }}>
            <button className="btn btn-ghost">Meet the author</button>
          </Link>
        </div>

        <div
          style={{
            position: 'absolute',
            bottom: '2rem',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '6px',
            animation: 'fadeIn 1s 1s ease both',
          }}
        >
          <span style={{ fontSize: '11px', color: 'var(--muted)', letterSpacing: '0.15em', textTransform: 'uppercase' }}>Scroll</span>
          <div
            style={{
              width: '1px',
              height: '40px',
              background: 'linear-gradient(to bottom, var(--accent), transparent)',
              opacity: 0.7,
            }}
          />
        </div>
      </section>

      <section style={{ padding: '4rem 2rem', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
        <div
          style={{
            maxWidth: '900px',
            margin: '0 auto',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
            gap: '2rem',
          }}
        >
          <StatCounter value={`${posts.length}`} label="Live Posts" color="var(--accent)" />
          <StatCounter value="12K" label="Readers/mo" color="var(--accent2)" />
          <StatCounter value="6" label="Topics" color="var(--accent4)" />
          <StatCounter value="2026" label="Built for now" color="var(--accent3)" />
        </div>
      </section>

      <section style={{ padding: '5rem 2rem', maxWidth: '1200px', margin: '0 auto' }}>
        <div className="reveal" style={{ marginBottom: '2.5rem' }}>
          <div className="section-label">Featured this week</div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem,5vw,3.5rem)', letterSpacing: '0.05em', lineHeight: 1 }}>
            TOP STORIES
          </h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.25rem' }}>
          {featured.map((post, index) => (
            <PostCard key={post.id} post={post} index={index} size="featured" />
          ))}
        </div>
      </section>

      <section style={{ padding: '2rem 2rem 4rem', maxWidth: '1200px', margin: '0 auto' }}>
        <div className="reveal" style={{ marginBottom: '1.5rem' }}>
          <div className="section-label">Browse by topic</div>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
          {trendingTopics.map((topic) => (
            <Link key={topic} to={`/blog?q=${encodeURIComponent(topic)}`} style={{ textDecoration: 'none' }}>
              <span
                className="reveal glass topic-chip"
                style={{
                  display: 'inline-block',
                  padding: '8px 18px',
                  borderRadius: '50px',
                  fontSize: '13px',
                  fontWeight: 500,
                  color: 'var(--muted2)',
                  cursor: 'pointer',
                }}
              >
                {topic}
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section style={{ padding: '2rem 2rem 5rem', maxWidth: '1200px', margin: '0 auto' }}>
        <div className="reveal" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2rem' }}>
          <div>
            <div className="section-label">Latest from the blog</div>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.8rem,4vw,2.8rem)', letterSpacing: '0.05em', lineHeight: 1 }}>
              RECENT POSTS
            </h2>
          </div>
          <Link to="/blog" style={{ textDecoration: 'none' }}>
            <button className="btn btn-ghost" style={{ padding: '8px 20px', fontSize: '13px' }}>
              View all
            </button>
          </Link>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.25rem' }}>
          {rest.map((post, index) => (
            <PostCard key={post.id} post={post} index={index} />
          ))}
        </div>
      </section>

      <section id="subscribe" style={{ padding: '5rem 2rem', borderTop: '1px solid var(--border)' }}>
        <div
          className="reveal glass"
          style={{
            maxWidth: '680px',
            margin: '0 auto',
            textAlign: 'center',
            padding: '3.5rem 2rem',
            borderRadius: '28px',
            background: 'linear-gradient(135deg, rgba(0,245,160,0.05), rgba(0,102,255,0.05))',
            border: '1px solid rgba(0,245,160,0.15)',
            boxShadow: '0 24px 48px rgba(0,0,0,0.22)',
          }}
        >
          <div className="section-label" style={{ justifyContent: 'center' }}>Stay informed</div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.5rem,6vw,4rem)', letterSpacing: '0.05em', marginBottom: '1rem', lineHeight: 1 }}>
            NEVER MISS A SHIFT
          </h2>
          <p style={{ fontSize: '15px', color: 'var(--muted2)', marginBottom: '2rem', lineHeight: 1.7 }}>
            Get the sharpest TrendPulse stories delivered straight to your inbox. No spam, just strong ideas.
          </p>
          <div style={{ display: 'flex', gap: '0.75rem', maxWidth: '420px', margin: '0 auto', flexWrap: 'wrap', justifyContent: 'center' }}>
            <input
              type="email"
              placeholder="your@email.com"
              style={{
                flex: 1,
                minWidth: '200px',
                padding: '12px 20px',
                background: 'rgba(255,255,255,0.06)',
                border: '1px solid var(--border2)',
                borderRadius: '50px',
                color: 'var(--text)',
                fontFamily: 'var(--font-body)',
                fontSize: '14px',
                outline: 'none',
              }}
            />
            <button className="btn btn-primary">Subscribe</button>
          </div>
          <p style={{ fontSize: '11px', color: 'var(--muted)', marginTop: '1rem' }}>Joined by 12,000+ curious readers</p>
        </div>
      </section>
    </main>
  );
}
