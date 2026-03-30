import { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useScrollReveal } from '../hooks/useScrollReveal';
import Footer from '../components/Footer';
import PostCard from '../components/PostCard';
import { posts } from '../data/posts';
import { getNotFoundMeta, getPostMeta, SITE_URL } from '../data/site';
import { applySeo } from '../lib/seo';

function ReadingProgress({ progress }) {
  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        zIndex: 300,
        height: '3px',
        width: `${progress}%`,
        background: 'linear-gradient(90deg, var(--accent), var(--accent2))',
        transition: 'width 0.1s linear',
        boxShadow: '0 0 12px rgba(0,245,160,0.6)',
      }}
    />
  );
}

function ReadTracker({ read, wordCount }) {
  return <span style={{ fontSize: '12px', color: 'var(--muted)' }}>{read} / {wordCount} words read</span>;
}

function useReadingMetrics(wordCount) {
  const [metrics, setMetrics] = useState({ progress: 0, readWords: 0 });

  useEffect(() => {
    let ticking = false;

    const calculate = () => {
      ticking = false;

      const element = document.documentElement;
      const total = element.scrollHeight - element.clientHeight;
      const progress = total > 0 ? (element.scrollTop / total) * 100 : 0;
      const readWords = Math.round(Math.min(progress / 100, 1) * wordCount);

      setMetrics({
        progress,
        readWords,
      });
    };

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(calculate);
    };

    calculate();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [wordCount]);

  return metrics;
}

function PostContent({ content }) {
  const lines = content.split('\n').filter((line) => line.trim());
  const blocks = [];
  let listItems = [];

  const flushList = () => {
    if (listItems.length) {
      blocks.push({ type: 'list', items: listItems });
      listItems = [];
    }
  };

  lines.forEach((line) => {
    if (line.startsWith('- ')) {
      listItems.push(line.replace('- ', ''));
      return;
    }

    flushList();

    if (line.startsWith('## ')) {
      blocks.push({ type: 'h2', content: line.replace('## ', '') });
      return;
    }

    if (line.startsWith('# ')) {
      blocks.push({ type: 'h3', content: line.replace('# ', '') });
      return;
    }

    if (line.startsWith('> ')) {
      blocks.push({ type: 'quote', content: line.replace('> ', '') });
      return;
    }

    blocks.push({ type: 'p', content: line });
  });

  flushList();

  return (
    <div style={{ fontSize: '17px', lineHeight: 1.85, color: 'rgba(240,239,255,0.88)' }}>
      {blocks.map((block, index) => {
        if (block.type === 'h2') {
          return (
            <h2
              key={index}
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(1.6rem,4vw,2.4rem)',
                letterSpacing: '0.04em',
                marginTop: '2.5rem',
                marginBottom: '1rem',
                color: 'var(--text)',
              }}
            >
              {block.content}
            </h2>
          );
        }

        if (block.type === 'h3') {
          return (
            <h3
              key={index}
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(1.2rem,3vw,1.8rem)',
                letterSpacing: '0.04em',
                marginTop: '2rem',
                marginBottom: '0.75rem',
                color: 'var(--accent)',
              }}
            >
              {block.content}
            </h3>
          );
        }

        if (block.type === 'quote') {
          return (
            <blockquote
              key={index}
              style={{
                borderLeft: '3px solid var(--accent)',
                paddingLeft: '1.5rem',
                margin: '2rem 0',
                color: 'var(--muted2)',
                fontStyle: 'italic',
                fontSize: '1.05rem',
              }}
            >
              {block.content}
            </blockquote>
          );
        }

        if (block.type === 'list') {
          return (
            <ul key={index} style={{ paddingLeft: '1.5rem', marginBottom: '1.5rem' }}>
              {block.items.map((item) => (
                <li key={item} style={{ marginBottom: '0.5rem', paddingLeft: '0.5rem', color: 'rgba(240,239,255,0.85)' }}>
                  {item}
                </li>
              ))}
            </ul>
          );
        }

        return (
          <p key={index} style={{ marginBottom: '1.5rem' }}>
            {block.content}
          </p>
        );
      })}
    </div>
  );
}

const fullContent = {
  'geo-content-strategy-2026': `## Search Is Not Dead. It Is Being Rewritten.

Publishers spent years optimizing for ten blue links. That model still matters, but it is no longer the whole game. In 2026, users expect search engines to summarize, compare, and answer before they click. AI Overviews changed how attention is distributed, and content teams that keep publishing as if it were still 2021 are already seeing the difference.

The uncomfortable truth is that generic, middle-of-the-road content is now easier than ever for a machine to compress. If your article can be reduced to a bland paragraph with three bullet points, the platform will happily do that for the reader.

## What Still Wins

Content still earns traffic when it gives the engine something worth citing and gives the reader something worth leaving the summary for. That usually means one of three things.

- Original framing that helps people understand a shift more clearly
- Real examples, workflows, or data that cannot be generated from thin air
- Strong point of view backed by enough evidence to feel useful, not noisy

The goal is no longer just ranking. The goal is being the source that deserves the click after the answer preview appears.

## Write for Resolution, Not Volume

A lot of content teams responded to AI search by producing even more articles. That is usually the wrong move. Volume without distinction teaches both readers and search systems that your publication is interchangeable.

The better move is to publish fewer pieces with sharper resolution. One strong article on how AI Overviews affect newsletter growth can outperform five thin explainers on "what is AI search." Specificity is now a defensive moat.

> The best content in 2026 does not just answer the query. It helps the reader make a better decision after the query.

## The New Optimization Stack

Modern search content needs a wider stack than keywords and backlinks.

- Clear structure so engines can understand the article fast
- Author signals that show a real person stands behind the insight
- Fresh examples that prove the piece is grounded in the current moment
- Internal links that cluster related expertise instead of isolated posts
- Brand consistency so users recognize and trust the source across channels

This is why independent sites with strong identity can still win. You do not have to out-publish giant media companies. You have to be clearer, more trustworthy, and more memorable in your niche.

## What TrendPulse Is Betting On

The editorial bet behind TrendPulse is simple: readers still want interpretation. They still want a person who has done the sorting, found the signal, and written the useful version.

Search will keep getting more answer-oriented. That makes human curation more valuable, not less. But only if the writing is specific enough to feel earned.

## Practical Moves for the Next 90 Days

- Refresh older posts so they reflect the current search landscape
- Add first-hand examples and real workflows wherever possible
- Tighten titles and introductions around one clear promise
- Build topic clusters instead of publishing disconnected trend pieces
- Track branded search and returning readers, not just raw clicks

The sites that win this era will treat discoverability as a brand problem, not just an SEO problem. Search can still grow a publication. It just rewards sharper work now.`,

  'future-of-ai-2026': `## The Quiet Revolution Already in Your Pocket

Artificial intelligence has crossed a threshold. It is no longer a science-fiction concept sitting on the edge of daily life. It is the invisible layer underneath almost every digital experience you have. Your email filters spam. Your phone organizes photos. Your apps recommend what to watch, buy, and read with eerie confidence.

But 2026 feels different because AI is not only responding. It is beginning to act.

## What AI Agents Mean for Everyday Life

The big shift is the move from assistants to agents. Assistants answer questions. Agents complete tasks. They book meetings, sort your inbox, compare options, summarize documents, and connect actions across tools that used to live in separate tabs.

This changes the value of software. The interface matters less when the outcome can be delegated. People do not want more dashboards. They want fewer steps between intention and result.

> We are moving from AI as a tool to AI as a collaborator, and that changes how work gets organized.

## The Three Waves Happening at Once

The first wave was language. Models got good enough to write, summarize, and explain. Most people have already felt this.

The second wave is reasoning. Systems can now break down a task, plan a sequence, and handle ambiguity with much less hand-holding.

The third wave is memory and personalization. This is where things get powerful. AI that remembers your preferences, your tone, your usual workflow, and your priorities becomes much more than a chatbot. It becomes infrastructure.

## The Job Question Is Real

Some work is being compressed. Basic customer support, repetitive research, simple asset production, and lower-level coding tasks are already affected. Pretending otherwise does not help anyone.

But the real opportunity is not just technical skill. It is judgment. People who know how to frame the problem, verify the output, and make better decisions with AI will be worth more, not less.

## What to Do Next

- Learn the leading AI tools in your field deeply, not casually
- Build taste and judgment so you can tell good output from weak output
- Focus on communication, strategy, and synthesis
- Keep a healthy skepticism because confident output is not always correct

The people who thrive in the next few years will not be the loudest evangelists or the most fearful critics. They will be the ones who understand how to work with these systems while keeping strong human standards intact.`,

  'top-travel-2026': `## Travel Has Changed. Have You?

The modern traveler wants more than a checklist and a perfect photo. In 2026, the best trips are defined by depth, local texture, and slower experiences that feel harder to replicate through a screen.

The destinations getting attention now are not always the loudest ones. They are the places that still feel specific. They reward curiosity, time, and presence.

## Places Leading the Shift

The Faroe Islands continue to stand out for raw scenery and careful tourism controls. Tbilisi keeps attracting travelers who want architecture, food, and culture without the over-produced feeling of a city built for visitors. Hokkaido offers a version of Japan that feels spacious, seasonal, and grounded in place.

Muscat is increasingly appealing to travelers who want beauty without spectacle. Medellin keeps evolving into a city people visit for design, climate, and reinvention rather than outdated narratives.

## What Better Travel Looks Like

The strongest travel trend is not a place. It is a behavior shift.

- Fewer stops and longer stays
- Smaller itineraries with more room for surprise
- More neighborhood-level exploration and fewer tourist checklists
- Greater respect for local cost of living, customs, and pace

> The best trips in 2026 are not optimized for content. They are optimized for memory.

## The New Traveler Advantage

Technology actually helps when used well. AI planning tools can reduce the logistics tax, compare routes, and uncover local options faster than old-school trip planning. But the technology should support the trip, not dictate it.

If everything is over-optimized, the experience starts to feel synthetic. Leave margin in the schedule. Talk to people. Repeat places you like. Let the trip become more than a performance.

## A Better Travel Rule

Ask one question before booking anything: will this help me understand a place, or just pass through it?

That single filter removes a lot of forgettable travel. It also makes the remaining trip much more likely to matter.`,

  'building-wealth-20s': `## The Brutal Truth About Money in Your 20s

Most people overestimate how much money they need to get serious and underestimate how much discipline matters once they begin. The most important financial decisions in your twenties are usually not flashy. They are structural.

The habits you build early determine whether investing becomes automatic or forever postponed.

## The Three Layers of a Good Financial System

First, create stability. That means an emergency fund in cash and no dependence on credit cards to survive normal setbacks.

Second, automate retirement. If there is an employer match, take it. Then build a Roth IRA or equivalent long-term vehicle so compounding can do the work boringly and consistently.

Third, invest outside retirement if your base is covered. Broad, low-cost index funds still beat most attempts to outsmart the market over long periods.

## Focus on Big Levers

People love optimizing tiny expenses because they feel manageable. But income growth, housing costs, and transportation decisions usually matter far more.

One good salary negotiation can outperform months of cutting small luxuries. One wise move on rent can create years of breathing room.

> Wealth usually looks like systems repeated over time, not dramatic financial genius.

## A Practical Timeline

- Ages 22 to 25: stabilize, automate, and kill high-interest debt
- Ages 25 to 28: increase investing rate as income grows
- Ages 28 to 30: build optionality through skills and extra income streams

The goal by thirty is not perfection. The goal is to have a system that keeps building wealth even when life gets busy.

## The Mindset Shift

You do not need to feel rich to act like someone building wealth. You need clarity, patience, and enough consistency to let time become your ally.

Start earlier than feels necessary. Future you will care a lot more than present you thinks.`,

  'mindfulness-digital-age': `## We Are Drowning in Stimulation

The modern internet is built to interrupt you. Notifications, feeds, autoplay, recommendation loops, and constant context switching all compete for the same limited attention.

Mindfulness in 2026 is less about escaping technology and more about refusing to be governed by it.

## What Mindfulness Actually Means

At its core, mindfulness is noticing what you are doing while you are doing it. It sounds simple because it is simple. The challenge is that distraction is profitable for almost every platform you use.

That means attention now needs active defense.

## Three Practices That Still Work

Morning sovereignty matters. Give yourself even fifteen device-free minutes before the first scroll of the day.

Notification audits matter. Most alerts should be removed, not managed.

Digital sunsets matter. Cutting screens before bed improves sleep, and better sleep improves almost everything else.

> Calm is rarely found by accident anymore. It has to be designed.

## The Goal Is Agency

The point is not to reject the internet. The point is to build a relationship with it that feels chosen.

You can use powerful technology without handing it every spare minute of your attention. That boundary is becoming one of the most valuable forms of self-respect in modern life.`,

  'web-design-trends-2026': `## Design Is Getting Personality Back

After years of safe, polished sameness, the web is feeling expressive again. In 2026, design trends are less about copying one dominant startup style and more about creating a stronger editorial point of view.

## What Is Defining the Moment

Bento-style layouts remain popular because they let information breathe while still feeling dynamic. Motion is more purposeful now, with subtle transitions guiding attention instead of screaming for it. Typography is doing more structural work, often carrying the emotional weight of the interface.

Glassmorphism did not disappear. It matured. The better implementations feel restrained and atmospheric rather than decorative.

## AI Changes Production, Not Taste

AI can generate layouts, palettes, and mockups faster than ever. That raises the floor. It does not automatically raise the ceiling.

The differentiator is still taste. Designers who know what to emphasize, what to remove, and what should feel bold or quiet will stay valuable because the real problem is still communication.

> Great interfaces do not just look current. They make the message easier to feel and easier to trust.

## The Best Trend to Follow

Do not chase every trend. Choose the ones that reinforce the identity of the product. The strongest sites in 2026 feel like themselves, not like the average of every inspiration board online.`,

  'newsletter-growth-10k': `## Zero to Ten Thousand

Newsletter growth looks mysterious from the outside because people mostly share the outcome. The reality is usually much less glamorous. It is repetition, positioning, and writing with enough clarity that readers want to pass it on.

## The Early Advantage

The fastest-growing newsletters usually have a clear reader in mind. That clarity shapes topics, intros, pacing, and even the size of the ideas inside each issue.

Broad newsletters are hard to remember. Specific ones travel.

## The System That Matters

Consistency wins because it compounds. One issue per week for months creates familiarity. Familiarity creates trust. Trust creates referrals.

- Start with one repeatable format
- Keep the promise of the publication very clear
- Turn each issue into multiple distribution assets
- Ask for replies and shares instead of silently hoping for them

## What Most Creators Miss

Growth channels matter, but the product matters more. If the writing is forgettable, better distribution only accelerates churn.

> The best growth loop is still making people feel smarter after they read you.

## The Real Milestone

The first one thousand engaged readers matter more than vanity metrics. That is where a newsletter begins to feel like a durable asset instead of a personal experiment.

Build for that threshold first. Everything after that gets easier to believe.`,

  'creator-tool-stack-2026': `## Tools Do Not Create Leverage by Themselves

Every year creators get pitched a bigger stack. More dashboards, more automations, more subscriptions, more tabs. Starting from zero in 2026, I would still keep the stack narrow because complexity becomes drag faster than most people expect.

## The Stack I Would Choose

For writing, I would use one clean drafting environment and one publishing home base. For analytics, I would focus on just the signals that shape decisions: traffic sources, subscriber growth, returning readers, and conversion rates. For automation, I would only connect workflows that save recurring manual work.

- One publishing platform
- One newsletter platform
- One analytics source of truth
- One automation layer
- One notes system that survives tool churn

## What to Avoid

Avoid tools that promise leverage before you have a repeatable process. Automation magnifies both clarity and chaos. If your editorial workflow is shaky, extra software usually just makes it harder to see what is broken.

> The right stack should disappear into the background so the work can stay in the foreground.

## The Better Question

Do not ask which stack looks impressive. Ask which stack helps you publish consistently for six months without burning money or attention.

That answer is usually much simpler than the internet makes it sound.`,

  'focus-systems-for-founders': `## Attention Is the Real Bottleneck

Founders who also create content face a double demand. They need to build the thing and explain the thing. Most people fail not because they lack ambition, but because every day gets fragmented before deep work can happen.

## Build Systems Around Energy

The smartest focus system is rarely the most complicated. It is the one that protects your best hours.

For many founders, that means doing creation before communication. Make something before checking reactions to yesterday's work.

## Weekly Rhythms Beat Daily Reinvention

A simple weekly rhythm usually beats a heroic daily plan.

- One day for research and outlining
- Two days for deep production
- One day for distribution and follow-up
- One review block to reset the next week

That kind of rhythm lowers decision fatigue. It also helps content and product work reinforce each other instead of competing for attention.

> Focus is not just saying no to distractions. It is saying yes to a better recurring pattern.

## Protect the Default

If your calendar fills itself with meetings, messages, and reactive tasks, creative work becomes the leftover. That is why strong founders defend blocks of quiet time before they try to optimize anything else.

The internet will always offer another thing to respond to. Shipping still depends on the work you protected before the noise arrived.`,
};

export default function PostPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [copied, setCopied] = useState(false);

  useScrollReveal();

  const post = posts.find((item) => item.slug === slug);
  const related = posts.filter((item) => item.slug !== slug && item.category === post?.category).slice(0, 3);
  const content = fullContent[post?.id] || post?.content || 'Full content coming soon.';
  const { progress, readWords } = useReadingMetrics(post?.wordCount || 0);

  useEffect(() => {
    if (!post) {
      applySeo(getNotFoundMeta());
      return undefined;
    }

    applySeo(getPostMeta(post));
  }, [post]);

  if (!post) {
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
        <div style={{ fontFamily: 'var(--font-display)', fontSize: '6rem', opacity: 0.2 }}>404</div>
        <p style={{ color: 'var(--muted)', marginBottom: '2rem' }}>Post not found.</p>
        <button className="btn btn-ghost" onClick={() => navigate('/blog')}>
          Back to blog
        </button>
      </div>
    );
  }

  const shareUrl = `${SITE_URL}/blog/${post.slug}`;

  const copyLink = () => {
    navigator.clipboard.writeText(shareUrl).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <>
      <ReadingProgress progress={progress} />
      <main style={{ position: 'relative', zIndex: 2, paddingTop: '72px' }}>
        <div style={{ position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', inset: 0, background: post.gradient, opacity: 0.12 }} />
          <div style={{ position: 'relative', maxWidth: '860px', margin: '0 auto', padding: '5rem 2rem 3.5rem', textAlign: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem', marginBottom: '2rem', animation: 'fadeIn 0.5s ease both' }}>
              <button
                onClick={() => navigate(-1)}
                style={{
                  background: 'none',
                  border: '1px solid var(--border)',
                  color: 'var(--muted2)',
                  padding: '5px 14px',
                  borderRadius: '50px',
                  fontSize: '13px',
                  cursor: 'pointer',
                  fontFamily: 'var(--font-body)',
                  transition: 'all 0.2s',
                }}
              >
                Back
              </button>
              <span className="tag" style={{ background: post.categoryBg, color: post.categoryColor, border: `1px solid ${post.categoryColor}33` }}>
                {post.category}
              </span>
            </div>

            <h1
              itemProp="headline"
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(2.2rem,6vw,5rem)',
                letterSpacing: '0.03em',
                lineHeight: 0.95,
                marginBottom: '1.5rem',
                animation: 'fadeUp 0.6s 0.1s var(--ease) both',
              }}
            >
              {post.title}
            </h1>

            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '1rem',
                justifyContent: 'center',
                alignItems: 'center',
                fontSize: '13px',
                color: 'var(--muted)',
                animation: 'fadeUp 0.6s 0.2s var(--ease) both',
                marginBottom: '2rem',
              }}
            >
              <span>{post.author}</span>
              <span>|</span>
              <time dateTime={post.dateISO}>{post.date}</time>
              <span>|</span>
              <span>{post.readTime}</span>
              <span>|</span>
              <ReadTracker read={readWords} wordCount={post.wordCount} />
            </div>

            <div
              style={{
                fontSize: '5rem',
                marginBottom: '2.5rem',
                filter: 'drop-shadow(0 8px 30px rgba(0,0,0,0.5))',
                animation: 'fadeUp 0.6s 0.3s var(--ease) both',
              }}
            >
              {post.emoji}
            </div>
          </div>
        </div>

        <article itemScope itemType="https://schema.org/BlogPosting" style={{ maxWidth: '720px', margin: '0 auto', padding: '0 2rem 4rem' }}>
          <meta itemProp="author" content={post.author} />
          <meta itemProp="datePublished" content={post.dateISO} />
          <meta itemProp="keywords" content={post.tags?.join(', ')} />

          <p
            style={{
              fontSize: '1.2rem',
              fontWeight: 500,
              color: 'var(--muted2)',
              lineHeight: 1.65,
              marginBottom: '2.5rem',
              borderLeft: '3px solid var(--accent)',
              paddingLeft: '1.25rem',
              fontStyle: 'italic',
            }}
          >
            {post.excerpt}
          </p>

          <div itemProp="articleBody">
            <PostContent content={content} />
          </div>

          <div style={{ marginTop: '3rem', paddingTop: '2rem', borderTop: '1px solid var(--border)' }}>
            <p style={{ fontSize: '12px', color: 'var(--muted)', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '0.75rem' }}>Topics</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              {post.tags?.map((tag) => (
                <Link key={tag} to={`/blog?q=${encodeURIComponent(tag)}`} style={{ textDecoration: 'none' }}>
                  <span
                    className="glass tag"
                    style={{ color: 'var(--muted2)', fontSize: '12px', padding: '4px 12px', cursor: 'pointer', transition: 'color 0.2s' }}
                    onMouseEnter={(e) => (e.target.style.color = 'var(--accent)')}
                    onMouseLeave={(e) => (e.target.style.color = 'var(--muted2)')}
                  >
                    #{tag}
                  </span>
                </Link>
              ))}
            </div>
          </div>

          <div style={{ marginTop: '2rem', paddingTop: '2rem', borderTop: '1px solid var(--border)', display: 'flex', gap: '0.75rem', flexWrap: 'wrap', alignItems: 'center' }}>
            <span style={{ fontSize: '13px', color: 'var(--muted)', marginRight: '0.25rem' }}>Share:</span>
            <a
              href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(post.title)}`}
              target="_blank"
              rel="noopener noreferrer"
              style={{ textDecoration: 'none' }}
            >
              <button className="btn btn-ghost" style={{ padding: '6px 14px', fontSize: '12px' }}>
                Twitter
              </button>
            </a>
            <a
              href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`}
              target="_blank"
              rel="noopener noreferrer"
              style={{ textDecoration: 'none' }}
            >
              <button className="btn btn-ghost" style={{ padding: '6px 14px', fontSize: '12px' }}>
                LinkedIn
              </button>
            </a>
            <button className="btn btn-ghost" style={{ padding: '6px 14px', fontSize: '12px' }} onClick={copyLink}>
              {copied ? 'Copied' : 'Copy link'}
            </button>
          </div>
        </article>

        {related.length > 0 && (
          <section style={{ maxWidth: '1200px', margin: '0 auto', padding: '3rem 2rem 5rem', borderTop: '1px solid var(--border)' }}>
            <div className="reveal" style={{ marginBottom: '2rem' }}>
              <div className="section-label">Keep reading</div>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.8rem,4vw,2.8rem)', letterSpacing: '0.05em' }}>
                MORE IN {post.category.toUpperCase()}
              </h2>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.25rem' }}>
              {related.map((relatedPost, index) => (
                <PostCard key={relatedPost.id} post={relatedPost} index={index} />
              ))}
            </div>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}
