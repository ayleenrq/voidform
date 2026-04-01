import './Footer.css';

const SOCIALS = [
  { label: 'Instagram', href: '#' },
  { label: 'Twitter / X', href: '#' },
  { label: 'Pinterest', href: '#' },
];

const FOOTER_LINKS = [
  { group: 'Editorial', links: ['Issue Archive', 'Contributors', 'Submissions'] },
  { group: 'Collection', links: ['Shop', 'Lookbook', 'Press'] },
  { group: 'Company', links: ['About', 'Contact', 'Privacy'] },
];

export default function Footer() {
  return (
    <footer className="footer" aria-label="Site footer">
      <div className="footer__top">
        <div className="footer__brand">
          <p className="footer__wordmark">VOIDFORM</p>
          <p className="footer__tagline">Noir Editorial — SS 2025</p>
        </div>

        <nav className="footer__nav" aria-label="Footer navigation">
          {FOOTER_LINKS.map(({ group, links }) => (
            <div className="footer__nav-group" key={group}>
              <p className="footer__nav-label">{group}</p>
              <ul role="list">
                {links.map(link => (
                  <li key={link}>
                    <a href="#" className="footer__nav-link" data-hover>{link}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <div className="footer__contact">
          <p className="footer__contact-label">Contact</p>
          <a href="mailto:studio@voidform.co" className="footer__contact-email" data-hover>
            studio@voidform.co
          </a>
          <div className="footer__socials">
            {SOCIALS.map(s => (
              <a key={s.label} href={s.href} className="footer__social" data-hover>
                {s.label} ↗
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="footer__bottom">
        <span>© 2025 VOIDFORM. All rights reserved.</span>
        <span>Paris — Tokyo — New York</span>
      </div>
    </footer>
  );
}
