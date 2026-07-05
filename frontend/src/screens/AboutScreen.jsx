import { Link } from 'react-router-dom';
import Icon from '../components/Icon.jsx';
import Photo from '../components/Photo.jsx';
import { useQuery } from '@tanstack/react-query';
import { hotelsAPI } from '../lib/api.js';
import FullScreenLoader from '../components/FullScreenLoader.jsx';

const VALUES = [
  {
    icon: 'sparkle',
    title: 'A deliberate collection',
    body: 'We start with only a handful of exceptional spaces. Quality is our sole metric; we only list places that move us.',
  },
  {
    icon: 'compass',
    title: 'Locally owned & crafted',
    body: 'We bypass corporate chains entirely. You book directly with the creators, families, and visionaries who built the home.',
  },
  {
    icon: 'shield',
    title: 'Transparent terms',
    body: 'What you see is what you pay. No hidden service charges, no algorithm-driven price spikes, and a fair commission structure for our hosts.',
  },
];

const BUILDER = {
  name: 'Sarath Chandra KVL',
  role: 'Builder · Maintainer',
  handle: 'sarathchandra-kvl',
  bio: 'Designed and built Nestoria end-to-end — backend, frontend, database, infrastructure.',
};

export default function AboutScreen() {
  const statsQ = useQuery({
    queryKey: ['stats'],
    queryFn: () => hotelsAPI.stats(),
  });

  if (statsQ.isLoading) {
    return <FullScreenLoader />;
  }

  return (
    <div>
      {/* HERO */}
      <section className="hero" style={{ paddingBottom: 0 }}>
        <div className="container-wide">
          <div className="fade-up" style={{ textAlign: 'center', maxWidth: 800, margin: '0 auto', paddingTop: '40px', paddingBottom: '60px' }}>
            <div className="hero-eyebrow" style={{ justifyContent: 'center', marginBottom: 24 }}>
              <span className="eyebrow">About Nestoria</span>
            </div>
            <h1 className="h-display hero-title" style={{ fontSize: 'clamp(48px, 6vw, 84px)', lineHeight: 1.05 }}>
              Fewer choices,<br/>
              <em>better spaces.</em>
            </h1>
            <p className="hero-sub" style={{ margin: '32px auto 0', maxWidth: 640 }}>
              Nestoria curates independent retreats across the Indian subcontinent. Founded as an antidote to endless scrolling, we offer a highly opinionated, editorial approach to discovering your next getaway.
            </p>
          </div>
          
          <div className="fade-up d2">
            <div style={{ position: 'relative', width: '100%', aspectRatio: '21/9', overflow: 'hidden', borderRadius: 24 }}>
              <img 
                src="https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=1600&auto=format&fit=crop&q=80" 
                alt="Nestoria aesthetic" 
                style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
              />
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="stats">
        <div className="container-wide">
          <div className="stats-grid">
            <div><div className="stat-num">{statsQ.data?.hotels_count ?? '—'}</div><div className="stat-label">Curated stays</div></div>
            <div><div className="stat-num">{statsQ.data?.destinations_count ?? '—'}</div><div className="stat-label">Destinations</div></div>
            <div><div className="stat-num">2024</div><div className="stat-label">Year founded</div></div>
            <div><div className="stat-num">{statsQ.data?.happy_customers ?? '—'}</div><div className="stat-label">Happy customers</div></div>
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="section" style={{ background: 'var(--bg-inset)', borderTop: '1px solid var(--line)', borderBottom: '1px solid var(--line)', marginTop: 80 }}>
        <div className="container-wide">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: 64, alignItems: 'start' }}>
            <div className="section-head" style={{ position: 'sticky', top: 120 }}>
              <div className="section-title">
                <div className="eyebrow mb-3">— What we do differently</div>
                <h2 className="h-1">Three principles we never compromise.</h2>
              </div>
            </div>
            <div className="stack" style={{ gap: 40 }}>
              {VALUES.map((v, i) => (
                <div key={v.title} style={{ paddingBottom: i !== VALUES.length - 1 ? 40 : 0, borderBottom: i !== VALUES.length - 1 ? '1px solid var(--line)' : 'none', display: 'flex', gap: 32, alignItems: 'flex-start' }}>
                  <span style={{ width: 64, height: 64, borderRadius: 16, background: 'var(--bg)', border: '1px solid var(--line)', color: 'var(--ink)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <Icon name={v.icon} size={28} />
                  </span>
                  <div>
                    <h3 className="serif" style={{ fontSize: 28, lineHeight: 1.2, marginBottom: 12 }}>{v.title}</h3>
                    <p className="text-muted" style={{ fontSize: 16, lineHeight: 1.7, maxWidth: 480 }}>{v.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* STORY */}
      <section className="section">
        <div className="container-wide" style={{ maxWidth: 800, margin: '0 auto', textAlign: 'center' }}>
          <div className="eyebrow mb-3">— Our story</div>
          <h2 className="h-1" style={{ fontSize: 'clamp(32px, 4vw, 56px)', marginBottom: 48 }}>Hospitality, seen through an editorial lens.</h2>
          <div className="stack" style={{ '--gap': '24px', fontSize: 18, lineHeight: 1.8, color: 'var(--ink-2)', textAlign: 'left' }}>
            <p>Modern travel platforms optimize for volume, overwhelming you with identical choices. We optimize for memory, focusing entirely on spaces that leave a lasting impression.</p>
            <p>We built Nestoria to feel less like a search engine and more like a well-curated journal. If a property is remote, we’ll tell you. If the cell service drops out, we consider it a feature and say so.</p>
            <p>Our model is relentlessly simple. We don't employ dynamic pricing algorithms or false scarcity tactics. We take a flat, sustainable commission, ensuring that the host retains the vast majority of your payment.</p>
            <p>Ultimately, our value lies in what we say no to. There are thousands of boutique stays. We only feature the ones that have earned their place on this page.</p>
          </div>
        </div>
      </section>

      {/* TEAM */}
      <section className="section" style={{ borderTop: '1px solid var(--line)' }}>
        <div className="container-wide">
          <div className="card-flat" style={{ padding: 48, maxWidth: 500, margin: '0 auto', textAlign: 'center', background: 'transparent' }}>
            <span className="avatar" style={{ width: 80, height: 80, fontSize: 32, margin: '0 auto' }}>{BUILDER.name[0]}</span>
            <h3 className="serif mt-4" style={{ fontSize: 28, lineHeight: 1.2 }}>{BUILDER.name}</h3>
            <div className="eyebrow mt-2" style={{ justifyContent: 'center' }}>{BUILDER.role}</div>
            <p className="text-muted mt-4" style={{ fontSize: 15, lineHeight: 1.7 }}>{BUILDER.bio}</p>
            <a
              href={`https://github.com/${BUILDER.handle}`}
              target="_blank"
              rel="noreferrer"
              className="eyebrow mt-5"
              style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: 'var(--ink)', borderBottom: '1px solid var(--ink)', paddingBottom: 2 }}
            >
              @{BUILDER.handle} <Icon name="arrow-up-right" size={12} />
            </a>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section">
        <div className="container-wide">
          <div className="card cta-card">
            <div>
              <div className="eyebrow mb-3">— The deeper narrative</div>
              <h2 className="h-1" style={{ maxWidth: 580 }}>Read before you roam.</h2>
              <p className="section-sub mt-3" style={{ maxWidth: 480 }}>Our journal captures the quiet moments, the people, and the landscapes that define our collection.</p>
            </div>
            <div className="stack" style={{ '--gap': '12px' }}>
              <Link to="/journal" className="btn btn-accent btn-lg">Read the journal <Icon name="arrow-right" size={14} /></Link>
              <Link to="/hotels" className="btn btn-ghost btn-lg">Or browse stays</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
