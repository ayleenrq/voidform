import './Trends.css';

const TREND_TAGS = ['Minimal Architecture', 'Raw Structure', 'Neo-Classicism', 'Dark Utility'];

export default function Trends() {
  return (
    <section className="trends" id="editorial" aria-label="Trends editorial section">
      <div className="trends__kicker">
        <div className="divider" />
        <span className="trends__kicker-text">Featured Story — 07</span>
      </div>

      {/* Big statement headline */}
      <div className="trends__headline-block">
        <h2 className="trends__headline reveal">
          <span className="trends__headline-super">Moving</span>
          <span className="trends__headline-main">WITH</span>
        </h2>

        {/* Tag row */}
        <div className="trends__tags reveal delay-2">
          {TREND_TAGS.map(t => (
            <span className="trends__tag" key={t}>{t}</span>
          ))}
        </div>
      </div>

      {/* Large image + side text composition */}
      <div className="trends__composition">
        <div className="trends__img-large reveal-left">
          <img src="/trend_editorial.png" alt="Three avant-garde models, editorial fashion" />
          <div className="trends__img-overlay">
            <span>SPRING / SUMMER 2025</span>
          </div>
        </div>

        <div className="trends__side">
          <h3 className="trends__side-headline reveal delay-1">
            Innovative<br />
            <em>Tension</em>
          </h3>

          <div className="trends__side-copy reveal delay-2">
            <p>
              This season we explore tension — not as conflict,
              but as the creative force between opposing ideas.
              Heavy meets ethereal. Strict meets fluid.
            </p>
            <p>
              The collection reads as a series of architectural
              propositions where the body becomes the site of
              experiment.
            </p>
          </div>

          <div className="trends__number-accent" aria-hidden="true">07</div>
        </div>
      </div>

      {/* Horizontal scroll label */}
      <div className="trends__footer-bar reveal">
        <span>Continue reading ↓</span>
        <div className="trends__footer-line" />
        <span>SS 2025 — Issue 07</span>
      </div>
    </section>
  );
}
