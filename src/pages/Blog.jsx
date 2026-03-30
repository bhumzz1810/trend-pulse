import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useScrollReveal } from '../hooks/useScrollReveal';
import PostCard from '../components/PostCard';
import Footer from '../components/Footer';
import { posts, categories } from '../data/posts';
import { getBlogMeta } from '../data/site';
import { applySeo } from '../lib/seo';

export default function Blog() {
  const [searchParams] = useSearchParams();
  const [search, setSearch] = useState(searchParams.get('q') || '');
  const [activeCategory, setActiveCategory] = useState(searchParams.get('cat') || 'All');

  useScrollReveal();

  useEffect(() => {
    applySeo(
      getBlogMeta({
        searchQuery: search,
        category: activeCategory,
      })
    );
  }, [search, activeCategory]);

  const filtered = posts.filter((post) => {
    const matchesCategory = activeCategory === 'All' || post.category === activeCategory;
    const query = search.toLowerCase();
    const matchesSearch =
      !query ||
      post.title.toLowerCase().includes(query) ||
      post.excerpt.toLowerCase().includes(query) ||
      post.tags?.some((tag) => tag.toLowerCase().includes(query));

    return matchesCategory && matchesSearch;
  });

  return (
    <>
      <main style={{ position: 'relative', zIndex: 2, paddingTop: '72px' }}>
        <section style={{ padding: '5rem 2rem 3rem', maxWidth: '900px', margin: '0 auto', textAlign: 'center' }}>
          <div className="section-label" style={{ justifyContent: 'center' }}>All articles</div>
          <h1
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(3rem,8vw,7rem)',
              letterSpacing: '0.05em',
              lineHeight: 0.95,
              animation: 'fadeUp 0.6s var(--ease) both',
            }}
          >
            THE BLOG
          </h1>
          <p style={{ color: 'var(--muted2)', marginTop: '1.25rem', fontSize: '1.05rem', lineHeight: 1.7, animation: 'fadeUp 0.6s 0.1s var(--ease) both' }}>
            Deep dives, practical breakdowns, and trend analysis across the subjects shaping modern internet life.
          </p>

          <div style={{ maxWidth: '480px', margin: '2rem auto 0', animation: 'fadeUp 0.6s 0.2s var(--ease) both' }}>
            <div className="glass" style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '10px 16px 10px 20px', borderRadius: '50px' }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true" style={{ color: 'var(--muted)' }}>
                <path
                  d="M21 21L16.65 16.65M18 10.5C18 14.64 14.64 18 10.5 18C6.36 18 3 14.64 3 10.5C3 6.36 6.36 3 10.5 3C14.64 3 18 6.36 18 10.5Z"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <input
                type="search"
                placeholder="Search articles or topics"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                style={{
                  background: 'none',
                  border: 'none',
                  outline: 'none',
                  color: 'var(--text)',
                  fontFamily: 'var(--font-body)',
                  fontSize: '14px',
                  flex: 1,
                }}
              />
              {search && (
                <button
                  onClick={() => setSearch('')}
                  style={{ background: 'none', border: 'none', color: 'var(--muted)', cursor: 'pointer', fontSize: '14px' }}
                >
                  X
                </button>
              )}
            </div>
          </div>
        </section>

        <div
          style={{
            display: 'flex',
            gap: '0.5rem',
            flexWrap: 'wrap',
            justifyContent: 'center',
            padding: '0 2rem 2.5rem',
            animation: 'fadeUp 0.6s 0.3s var(--ease) both',
          }}
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              style={{
                padding: '7px 18px',
                borderRadius: '50px',
                border: activeCategory === category ? '1px solid rgba(0,245,160,0.4)' : '1px solid var(--border)',
                background: activeCategory === category ? 'rgba(0,245,160,0.1)' : 'transparent',
                color: activeCategory === category ? 'var(--accent)' : 'var(--muted2)',
                fontFamily: 'var(--font-body)',
                fontSize: '13px',
                fontWeight: 500,
                cursor: 'pointer',
                transition: 'all 0.2s',
              }}
            >
              {category}
            </button>
          ))}
        </div>

        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 2rem 6rem' }}>
          {filtered.length > 0 ? (
            <>
              <p style={{ fontSize: '13px', color: 'var(--muted)', marginBottom: '1.5rem' }}>
                {filtered.length} {filtered.length === 1 ? 'article' : 'articles'} found
                {activeCategory !== 'All' && ` in ${activeCategory}`}
                {search && ` for "${search}"`}
              </p>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.25rem' }}>
                {filtered.map((post, index) => (
                  <PostCard key={post.id} post={post} index={index} />
                ))}
              </div>
            </>
          ) : (
            <div style={{ textAlign: 'center', padding: '5rem 2rem' }}>
              <div style={{ fontSize: '3rem', marginBottom: '1rem', color: 'var(--accent)' }}>?</div>
              <p style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', letterSpacing: '0.05em', marginBottom: '0.75rem' }}>NO RESULTS FOUND</p>
              <p style={{ color: 'var(--muted)', fontSize: '14px' }}>Try a different search term or category.</p>
              <button className="btn btn-ghost" style={{ marginTop: '1.5rem' }} onClick={() => { setSearch(''); setActiveCategory('All'); }}>
                Clear filters
              </button>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
