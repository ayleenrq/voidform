import './About.css';

export default function About() {
  return (
    <section className="about" id="about" aria-label="About section">
      <div className="about__header">
        <span className="about__label reveal">About / Manifesto</span>
        <div className="divider" />
      </div>

      <div className="about__inner">
        {/* Left: portrait stacked */}
        <div className="about__left">
          <div className="about__portrait reveal-left">
            <img src="/about_portrait.png" alt="Editorial model in tailored coat" />
          </div>
          <div className="about__portrait-caption reveal-left delay-1">
            <span className="about__portrait-num">02</span>
            <p>The body as architecture.<br />Silence as statement.</p>
          </div>
        </div>

        {/* Right: manifesto text */}
        <div className="about__right">
          <h2 className="about__headline reveal delay-1">
            <span className="about__headline-thin">We believe</span><br />
            <span>in the power</span><br />
            <span className="about__headline-thin">of</span>{' '}
            <span>silence.</span>
          </h2>

          <div className="about__body reveal delay-2">
            <p>
              VOIDFORM was born from the idea that the most powerful garment is
              one that speaks through absence. We study the negative space
              between fabric and skin, between structure and movement.
            </p>
            <p>
              Each collection is a visual essay — a conversation between the
              architectural and the organic, between restraint and release.
            </p>
          </div>

          <div className="about__stat-row reveal delay-3">
            <div className="about__stat">
              <span className="about__stat-num">2018</span>
              <span className="about__stat-desc">Founded</span>
            </div>
            <div className="about__stat-divider" />
            <div className="about__stat">
              <span className="about__stat-num">07</span>
              <span className="about__stat-desc">Collections</span>
            </div>
            <div className="about__stat-divider" />
            <div className="about__stat">
              <span className="about__stat-num">∞</span>
              <span className="about__stat-desc">Possibilities</span>
            </div>
          </div>

          <a href="#editorial" className="about__link reveal delay-4" data-hover>
            Read our manifesto ↗
          </a>
        </div>
      </div>

      {/* Wide statement */}
      <div className="about__statement" aria-hidden="true">
        <span>FORM</span>
        <div className="about__statement-line" />
        <span>VOID</span>
      </div>
    </section>
  );
}
