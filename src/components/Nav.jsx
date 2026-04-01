import { useEffect, useRef, useState } from 'react';
import './Nav.css';

const NAV_LINKS = ['Editorial', 'Collection', 'Archive', 'About'];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const navRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav className={`nav ${scrolled ? 'nav--scrolled' : ''}`} ref={navRef}>
      <a href="#" className="nav__logo" aria-label="VOIDFORM home">
        VOIDFORM
      </a>

      <ul className="nav__links" role="list">
        {NAV_LINKS.map(link => (
          <li key={link}>
            <a href={`#${link.toLowerCase()}`} className="nav__link">
              {link}
            </a>
          </li>
        ))}
      </ul>

      <div className="nav__right">
        <span className="nav__label">SS — 2025</span>
        <button
          className={`nav__burger ${menuOpen ? 'active' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          <span /><span />
        </button>
      </div>

      {/* Mobile overlay */}
      <div className={`nav__overlay ${menuOpen ? 'nav__overlay--open' : ''}`} role="dialog" aria-modal="true">
        <ul className="nav__overlay-links" role="list">
          {NAV_LINKS.map((link, i) => (
            <li key={link} style={{ transitionDelay: `${i * 0.07}s` }}>
              <a href={`#${link.toLowerCase()}`} onClick={() => setMenuOpen(false)}>
                {link}
              </a>
            </li>
          ))}
        </ul>
        <p className="nav__overlay-sub">VOIDFORM © 2025</p>
      </div>
    </nav>
  );
}
