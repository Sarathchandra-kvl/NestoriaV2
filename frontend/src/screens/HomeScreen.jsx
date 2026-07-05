import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';

import SearchBar from '../components/SearchBar.jsx';
import HotelCard from '../components/HotelCard.jsx';
import Photo from '../components/Photo.jsx';
import Icon from '../components/Icon.jsx';
import { hotelsAPI } from '../lib/api.js';
import { JOURNAL_POSTS } from '../lib/content.js';
import { useSavedHotels } from '../hooks/useSavedHotels.js';
import { useAuth } from '../context/AuthContext.jsx';
import FullScreenLoader from '../components/FullScreenLoader.jsx';

const JOURNAL = JOURNAL_POSTS;

export default function HomeScreen() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuth();
  const { isSaved, toggle: toggleSave } = useSavedHotels();
  const onSave = (id) => {
    if (!user) {
      navigate(`/login?next=${encodeURIComponent(location.pathname + location.search)}`);
      return;
    }
    toggleSave(id);
  };

  const destinationsQ = useQuery({
    queryKey: ['destinations'],
    queryFn: () => hotelsAPI.destinations().then((d) => d.destinations),
  });
  const featuredQ = useQuery({
    queryKey: ['hotels', 'featured'],
    queryFn: () => hotelsAPI.search({ sort: 'score' }).then((d) => d.hotels.slice(0, 4)),
  });
  const heroQ = useQuery({
    queryKey: ['hotels', 'hero', 'kashmir-zenith'],
    queryFn: () => hotelsAPI.detail('kashmir-zenith').then((d) => d.hotel),
  });
  const statsQ = useQuery({
    queryKey: ['stats'],
    queryFn: () => hotelsAPI.stats(),
  });

  if (featuredQ.isLoading || destinationsQ.isLoading || heroQ.isLoading || statsQ.isLoading) {
    return <FullScreenLoader />;
  }

  const goSearch = (q) => {
    const params = new URLSearchParams();
    if (q.location) params.set('location', q.location);
    if (q.checkin)  params.set('checkin',  q.checkin);
    if (q.checkout) params.set('checkout', q.checkout);
    if (q.guests)   params.set('guests',   q.guests);
    navigate(`/hotels?${params.toString()}`);
  };

  return (
    <div>
      {/* DRIBBBLE HERO */}
      <section className="dribbble-hero">
        <div className="container-wide">
          <div className="dribbble-container">
            <div className="dribbble-left">
              <h1 className="h-display" style={{fontSize: 'clamp(36px, 4.5vw, 54px)', lineHeight: 1.05}}>Discover Your<br/>Sanctuary</h1>
              <p className="mt-2" style={{fontWeight: 600, fontSize: 16}}>Thoughtfully curated for the quiet moments.</p>
              
              <div className="dribbble-desc-row mt-4">
                <p style={{fontSize: 14}}>We handpick distinctive properties designed for those who appreciate the subtleties of exceptional architecture and profound stillness.</p>
                <Link to="/hotels" className="btn btn-primary" style={{borderRadius: 999, padding: '10px 20px'}}>Explore ↗</Link>
              </div>
              
              <div className="dribbble-stats mt-6">
                <div><div className="stat-num" style={{fontSize: 24}}>{statsQ.data?.hotels_count ?? '—'}</div><div className="stat-label">Curated stays</div></div>
                <div><div className="stat-num" style={{fontSize: 24}}>{statsQ.data?.destinations_count ?? '—'}</div><div className="stat-label">Destinations</div></div>
                <div><div className="stat-num" style={{fontSize: 24}}>4.8<span style={{fontSize:14,opacity:.5}}>/5</span></div><div className="stat-label">Average rating</div></div>
              </div>

              {/* Small floating card at bottom left */}
              <Link to={featuredQ.data?.[1] ? `/hotel/${featuredQ.data[1].slug}` : '/hotels'} className="dribbble-small-card" style={{marginTop: 'var(--space-4)'}}>
                <img src={featuredQ.data?.[1]?.hero_image_url || 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800'} alt="Secondary property" style={{height: 100}} />
                <div className="dribbble-small-card-label" style={{top: 12, left: 12, padding: '2px 8px'}}>
                  {featuredQ.data?.[1] ? `${featuredQ.data[1].city}, ${featuredQ.data[1].region}` : 'Vancouver, Canada'}
                </div>
                <div className="mt-2 row" style={{justifyContent: 'space-between', padding: '0 8px'}}>
                  <span style={{fontSize: 12, fontWeight: 500}}>Popular</span>
                  <span style={{fontSize: 11, color: 'var(--ink-2)'}}>★★★★★</span>
                </div>
              </Link>
            </div>

            <div className="dribbble-right">
              {heroQ.data && (
                <Photo src={heroQ.data.hero_image_url} alt={heroQ.data.name} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
              )}
              
              <div className="dribbble-top-overlay" style={{position: 'absolute', top: 'var(--space-5)', left: 'var(--space-5)', display: 'flex', justifyContent: 'flex-start'}}>
                <p style={{fontSize: 15, fontWeight: 500, color: '#FFFFFF', textShadow: '0 2px 4px rgba(0,0,0,0.5)', maxWidth: '350px', textAlign: 'left'}}>
                  Step into spaces designed to slow time. Each home is chosen not just for its beauty, but for the profound sense of peace it offers.
                </p>
              </div>

              <div className="dribbble-search-overlay">
                <SearchBar onSubmit={goSearch} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DESTINATIONS */}
      <section className="section">
        <div className="container-wide">
          <div className="section-head">
            <div className="section-title">
              <div className="eyebrow mb-3">— Journeys</div>
              <h2 className="h-1">Find your horizon.</h2>
              <p className="section-sub">From misty highland trails to the edge of the Arabian Sea. Distinct landscapes, entirely new beginnings.</p>
            </div>
            <button className="btn btn-ghost btn-sm" onClick={() => navigate('/hotels')}>
              All destinations <Icon name="arrow-right" size={14} />
            </button>
          </div>
          <div className="dests-grid">
            {(destinationsQ.data || []).slice(0, 5).map((d) => (
              <div key={d.name} className="dest-card" onClick={() => navigate(`/hotels?location=${encodeURIComponent(d.name)}`)}>
                <Photo hue={d.hue || 'sand'} src={d.hero_image_url} alt={d.name} />
                <div className="dest-card-info">
                  <div>
                    <div className="dest-name">{d.name}</div>
                    <div className="dest-meta mt-2">{d.region}</div>
                  </div>
                  <div className="dest-meta">{d.stays} stays</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container-wide">
          <div className="section-head">
            <div className="section-title">
              <div className="eyebrow mb-3">— Handpicked</div>
              <h2 className="h-1">Spaces that left a lasting impression.</h2>
            </div>
            <button className="btn btn-ghost btn-sm" onClick={() => navigate('/hotels')}>
              View all stays <Icon name="arrow-right" size={14} />
            </button>
          </div>
          <div className="hotel-grid">
            {(featuredQ.data || []).map((h) => (
              <HotelCard key={h.id} hotel={h} saved={isSaved(h.id)} onSave={() => onSave(h.id)} />
            ))}
          </div>
        </div>
      </section>

      {/* JOURNAL */}
      <section className="section" style={{ background: 'var(--bg-inset)', borderTop: '1px solid var(--line)', borderBottom: '1px solid var(--line)' }}>
        <div className="container-wide">
          <div className="section-head">
            <div className="section-title">
              <div className="eyebrow mb-3">— The Journal</div>
              <h2 className="h-1">Stories from the quiet edges of the map.</h2>
            </div>
          </div>
          <div className="journal-gif-grid">
            {JOURNAL.map((j) => (
              <Link key={j.slug} to={`/journal/${j.slug}`} className="journal-gif-card">
                <div className="journal-gif-inner">
                  <img className="journal-static" src={j.src} alt={j.title} />
                  <img className="journal-animated" src={j.gif} alt={j.title} />
                </div>
                <div className="journal-gif-overlay">
                  <div className="dest-meta mb-1" style={{ color: 'rgba(255,255,255,0.7)', fontSize: 11 }}>
                    {j.dest.toUpperCase()} · {j.read.toUpperCase()} READ
                  </div>
                  <div className="serif" style={{ fontSize: 18, lineHeight: 1.2, color: 'white', fontWeight: 500 }}>{j.title}</div>
                  <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.6)', marginTop: 6 }}>{j.excerpt}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* HOST CTA */}
      <section className="section">
        <div className="container-wide">
          <div className="card cta-card">
            <div>
              <div className="eyebrow mb-3">— Join the Collection</div>
              <h2 className="h-1" style={{ maxWidth: 580 }}>If your space tells a story of craft and care, we’d love to see it.</h2>
              <p className="section-sub mt-3" style={{ maxWidth: 480 }}>
                We partner with visionary hosts who view hospitality as an art form. We don't do volume; we do exceptional.
              </p>
            </div>
            <div className="stack" style={{ '--gap': '12px' }}>
              <button className="btn btn-accent btn-lg" onClick={() => navigate('/login?role=host')}>
                Apply to host <Icon name="arrow-right" size={14} />
              </button>
              <button className="btn btn-ghost btn-lg" onClick={() => navigate('/become-host')}>Read our standards</button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
