import { useNavigate } from 'react-router-dom';

import Photo from '../components/Photo.jsx';

export default function NotFoundScreen() {
  const navigate = useNavigate();
  return (
    <div style={{ position: 'relative', width: '100%', height: 'calc(100vh - var(--header-height))', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
        <Photo hue="dusk" src="https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=1600&q=80&auto=format&fit=crop" alt="Lost" style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.7)' }} />
      </div>
      <div className="card-flat fade-up" style={{ position: 'relative', zIndex: 1, padding: '60px 40px', textAlign: 'center', maxWidth: 480, background: 'rgba(255, 255, 255, 0.1)', backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)', border: '1px solid rgba(255,255,255,0.2)', color: 'white' }}>
        <h1 className="h-display" style={{ color: 'white' }}><em>404</em></h1>
        <p className="mt-4" style={{ fontSize: 16, color: 'rgba(255,255,255,0.9)' }}>You've wandered off the map. Let's guide you back to our curated stays.</p>
        <button className="btn mt-6" style={{ background: 'white', color: 'black' }} onClick={() => navigate('/')}>Return to collection</button>
      </div>
    </div>
  );
}
