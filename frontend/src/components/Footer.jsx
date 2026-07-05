import { Link } from 'react-router-dom';

export default function Footer({ theme }) {
  return (
    <footer className="footer">
      <div className="container-wide">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link to="/" aria-label="Nestoria home" style={{ display: 'flex', alignItems: 'center', marginLeft: '-12px' }}>
              <img src={theme === 'dark' ? '/logo-light.png' : '/logo.png'} alt="Nestoria Logo" style={{ height: '56px', width: 'auto' }} />
            </Link>
            <p>A curated collection of stays for travellers who notice the details.</p>
          </div>
          <div className="footer-col">
            <h4>Discover</h4>
            <Link to="/hotels">Destinations</Link>
            <Link to="/hotels?sort=score">Featured stays</Link>
            <Link to="/hotels?sort=rating">Top rated</Link>
            <Link to="/journal">Journal</Link>
          </div>
          <div className="footer-col">
            <h4>Company</h4>
            <Link to="/about">About</Link>
            <Link to="/become-host">Become a host</Link>
          </div>
          <div className="footer-col">
            <h4>Support</h4>
            <Link to="/help">Help centre</Link>
            <Link to="/contact">Contact</Link>
          </div>
          <div className="footer-col">
            <h4>Legal</h4>
            <Link to="/legal">Terms</Link>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Nestoria Inc. — Crafted in India</span>
          <span className="text-mono">v 2.0 · Editorial</span>
        </div>
      </div>
    </footer>
  );
}
