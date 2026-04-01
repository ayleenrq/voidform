import './CTA.css';

export default function CTA() {
  return (
    <section className="cta" data-dark aria-label="Call to action">
      {/* Marquee line */}
      <div className="cta__marquee" aria-hidden="true">
        {Array(5).fill('DIFFERENT IS THE POINT — ').map((t, i) => (
          <span key={i}>{t}</span>
        ))}
      </div>

      <div className="cta__inner">
        <div className="cta__left">
          <h2 className="cta__headline reveal">
            Ready to<br />
            <em>challenge</em><br />
            form?
          </h2>
        </div>

        <div className="cta__right reveal delay-2">
          <p className="cta__body">
            Join a community of individuals who understand that fashion is not
            decoration — it is philosophy, architecture, and identity.
          </p>

          <div className="cta__actions">
            <a href="#" className="cta__btn cta__btn--primary" data-hover>
              Explore Collection
            </a>
            <a href="#" className="cta__btn cta__btn--ghost" data-hover>
              Read Archive ↗
            </a>
          </div>

          <div className="cta__note">
            <span>SS 2025</span>
            <span className="cta__note-divider">—</span>
            <span>Limited Edition</span>
            <span className="cta__note-divider">—</span>
            <span>Paris / Tokyo / NY</span>
          </div>
        </div>
      </div>

      {/* Bottom marquee */}
      <div className="cta__marquee cta__marquee--bottom" aria-hidden="true">
        {Array(5).fill('VOIDFORM — NOIR EDITORIAL — SS 2025 — ').map((t, i) => (
          <span key={i} style={{ animationDirection: 'reverse' }}>{t}</span>
        ))}
      </div>
    </section>
  );
}
