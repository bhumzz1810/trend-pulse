import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useScrollReveal } from '../hooks/useScrollReveal';
import Footer from '../components/Footer';
import { getAboutMeta } from '../data/site';
import { applySeo } from '../lib/seo';

const author = {
  name: 'Bhumil Parate',
  role: 'Founder, TrendPulse',
  image: '/author-bhumil-parate.png',
};

const skills = [
  { name: 'Writing & Storytelling', pct: 93, color: 'var(--accent)' },
  { name: 'Research & Analysis', pct: 88, color: 'var(--accent2)' },
  { name: 'SEO & Content Strategy', pct: 86, color: 'var(--accent4)' },
  { name: 'Web Development', pct: 78, color: 'var(--accent3)' },
];

const timeline = [
  { year: '2026', label: 'Expanded TrendPulse into a multi-topic trend and ideas blog' },
  { year: '2025', label: 'Launched TrendPulse and published the first stories' },
  { year: '2024', label: 'Started writing online and studying what makes content resonate' },
  { year: '2023', label: 'Began exploring storytelling, product thinking, and digital publishing' },
];

const statCards = [
  { icon: '48+', label: 'Articles Written', desc: 'Long-form posts across technology, finance, design, travel, and growth.' },
  { icon: '6', label: 'Core Topics', desc: 'A focused editorial mix built around ideas that shape how we live and work.' },
  { icon: '12K', label: 'Monthly Readers', desc: 'A growing audience of curious readers who want signal over noise.' },
  { icon: '3Y', label: 'Creative Journey', desc: 'Years spent refining research, storytelling, and publishing systems.' },
];

export default function About() {
  useScrollReveal();

  useEffect(() => {
    applySeo(getAboutMeta());
  }, []);

  return (
    <>
      <main style={{ position: 'relative', zIndex: 2, paddingTop: '72px' }}>
        <section style={{ padding: '5rem 2rem 4rem', maxWidth: '1000px', margin: '0 auto' }}>
          <div
            className="about-hero-grid"
            style={{
              display: 'grid',
              gridTemplateColumns: 'auto 1fr',
              gap: '4rem',
              alignItems: 'center',
            }}
          >
            <div style={{ position: 'relative' }}>
              <div
                style={{
                  width: '220px',
                  height: '220px',
                  borderRadius: '30px',
                  padding: '5px',
                  background: 'linear-gradient(135deg, var(--accent), var(--accent2), var(--accent3))',
                  boxShadow: '0 20px 60px rgba(0,245,160,0.2)',
                  animation: 'fadeUp 0.6s var(--ease) both',
                  position: 'relative',
                  zIndex: 1,
                }}
              >
                <img
                  src={author.image}
                  alt={author.name}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    borderRadius: '26px',
                    display: 'block',
                  }}
                />
              </div>
              <div
                style={{
                  position: 'absolute',
                  inset: '-14px',
                  borderRadius: '36px',
                  border: '1px solid rgba(0,245,160,0.2)',
                  transform: 'rotate(-4deg)',
                  opacity: 0.85,
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  bottom: 10,
                  right: -6,
                  zIndex: 2,
                  width: '18px',
                  height: '18px',
                  borderRadius: '50%',
                  background: 'var(--accent)',
                  boxShadow: '0 0 16px var(--accent)',
                  border: '2px solid var(--bg)',
                }}
              />
            </div>

            <div
              itemScope
              itemType="https://schema.org/Person"
              style={{ animation: 'fadeUp 0.6s 0.15s var(--ease) both' }}
            >
              <meta itemProp="image" content={`https://www.trendpulse.page${author.image}`} />
              <meta itemProp="url" content="https://www.trendpulse.page/about" />
              <div className="section-label">The writer</div>
              <h1
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(2.5rem,6vw,5rem)',
                  letterSpacing: '0.05em',
                  lineHeight: 0.95,
                  marginBottom: '1rem',
                }}
              >
                <span itemProp="name">{author.name}</span>
              </h1>
              <p
                itemProp="jobTitle"
                style={{
                  color: 'var(--accent)',
                  fontSize: '0.95rem',
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  marginBottom: '1rem',
                }}
              >
                {author.role}
              </p>
              <p itemProp="description" style={{ color: 'var(--muted2)', lineHeight: 1.75, fontSize: '15px', marginBottom: '1rem' }}>
                I built TrendPulse to turn fast-moving ideas into clear, useful writing. My work sits at the intersection of
                technology, creator growth, personal finance, design, and the habits shaping modern digital life.
              </p>
              <p style={{ color: 'var(--muted)', lineHeight: 1.75, fontSize: '14px', marginBottom: '1.75rem' }}>
                This is a place for thoughtful breakdowns, practical trend analysis, and writing that respects the reader&apos;s
                time. I care about signal, curiosity, and making complex subjects feel approachable without watering them down.
              </p>
              <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                <Link to="/blog" style={{ textDecoration: 'none' }}>
                  <button className="btn btn-primary">Read the blog</button>
                </Link>
                <Link to="/blog?cat=Technology" style={{ textDecoration: 'none' }}>
                  <button className="btn btn-ghost">Latest in tech</button>
                </Link>
                <Link to="/about#subscribe" style={{ textDecoration: 'none' }}>
                  <button className="btn btn-ghost">Subscribe</button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section style={{ padding: '3rem 2rem', maxWidth: '700px', margin: '0 auto' }}>
          <div className="reveal" style={{ marginBottom: '2rem' }}>
            <div className="section-label">What I do</div>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem,4vw,3rem)', letterSpacing: '0.05em' }}>CORE SKILLS</h2>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            {skills.map((skill) => (
              <div key={skill.name} className="reveal">
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                  <span style={{ fontSize: '14px', fontWeight: 500 }}>{skill.name}</span>
                  <span style={{ fontSize: '13px', color: 'var(--muted)' }}>{skill.pct}%</span>
                </div>
                <div style={{ height: '4px', background: 'rgba(255,255,255,0.07)', borderRadius: '4px', overflow: 'hidden' }}>
                  <div
                    style={{
                      height: '100%',
                      width: `${skill.pct}%`,
                      background: skill.color,
                      borderRadius: '4px',
                      boxShadow: `0 0 12px ${skill.color}88`,
                      transition: 'width 1s var(--ease)',
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        <section style={{ padding: '2rem 2rem 4rem', maxWidth: '1000px', margin: '0 auto' }}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: '1rem',
            }}
          >
            {statCards.map((card) => (
              <div key={card.label} className="glass reveal" style={{ padding: '1.5rem', borderRadius: '18px' }}>
                <div
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '2rem',
                    letterSpacing: '0.06em',
                    marginBottom: '0.75rem',
                    color: 'var(--accent)',
                  }}
                >
                  {card.icon}
                </div>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', letterSpacing: '0.05em', marginBottom: '4px' }}>
                  {card.label}
                </div>
                <div style={{ fontSize: '13px', color: 'var(--muted)', lineHeight: 1.5 }}>{card.desc}</div>
              </div>
            ))}
          </div>
        </section>

        <section style={{ padding: '2rem 2rem 4rem', maxWidth: '700px', margin: '0 auto' }}>
          <div className="reveal" style={{ marginBottom: '2rem' }}>
            <div className="section-label">The journey</div>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem,4vw,3rem)', letterSpacing: '0.05em' }}>TIMELINE</h2>
          </div>
          <div style={{ position: 'relative', paddingLeft: '2rem', borderLeft: '1px solid var(--border)' }}>
            {timeline.map((item, index) => (
              <div key={item.year} className="reveal" style={{ marginBottom: '2rem', position: 'relative', animationDelay: `${index * 0.1}s` }}>
                <div
                  style={{
                    position: 'absolute',
                    left: '-2.6rem',
                    top: '4px',
                    width: '12px',
                    height: '12px',
                    borderRadius: '50%',
                    background: index === 0 ? 'var(--accent)' : 'var(--border2)',
                    boxShadow: index === 0 ? '0 0 16px var(--accent)' : 'none',
                  }}
                />
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', color: 'var(--accent)', letterSpacing: '0.1em' }}>{item.year}</div>
                <div style={{ fontSize: '14px', color: 'var(--muted2)', marginTop: '2px' }}>{item.label}</div>
              </div>
            ))}
          </div>
        </section>

        <section id="subscribe" style={{ padding: '4rem 2rem 6rem', maxWidth: '680px', margin: '0 auto', textAlign: 'center' }}>
          <div
            className="glass reveal"
            style={{
              padding: '3rem 2rem',
              borderRadius: '28px',
              background: 'linear-gradient(135deg, rgba(0,245,160,0.05), rgba(0,102,255,0.05))',
              border: '1px solid rgba(0,245,160,0.15)',
            }}
          >
            <div className="section-label" style={{ justifyContent: 'center' }}>Stay in the loop</div>
            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(2rem,5vw,3.5rem)',
                letterSpacing: '0.05em',
                marginBottom: '1rem',
              }}
            >
              JOIN TRENDPULSE
            </h2>
            <p style={{ color: 'var(--muted2)', marginBottom: '2rem', fontSize: '14px', lineHeight: 1.7 }}>
              Weekly insights on emerging trends, digital culture, and practical ideas you can use right away.
            </p>
            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', justifyContent: 'center' }}>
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
          </div>
        </section>
      </main>

      <Footer />

      <style>{`
        @media (max-width: 640px) {
          .about-hero-grid {
            grid-template-columns: 1fr !important;
            justify-items: center;
            text-align: center;
            gap: 2rem !important;
          }

          .about-hero-grid .section-label {
            justify-content: center;
          }
        }
      `}</style>
    </>
  );
}
