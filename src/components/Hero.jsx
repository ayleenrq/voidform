import { useEffect, useRef } from 'react';
import './Hero.css';

export default function Hero() {
  const headlineRef = useRef(null);

  useEffect(() => {
    const headline = headlineRef.current;
    if (!headline) return;

    const letters = headline.querySelectorAll('.letter');
    letters.forEach((l, i) => {
      setTimeout(() => {
        l.style.opacity = '1';
        l.style.transform = 'translateY(0)';
      }, 100 + i * 60);
    });
  }, []);

  const splitText = (text) =>
    text.split('').map((char, i) => (
      <span
        key={i}
        className="letter"
        style={{ opacity: 0, transform: 'translateY(100%)', display: 'inline-block', transition: 'opacity 0.6s ease, transform 0.6s ease' }}
      >
        {char === ' ' ? '\u00A0' : char}
      </span>
    ));

  return (
    <section className="hero" id="hero" aria-label="Hero section">
      {/* Ticker tape */}
      <div className="hero__ticker" aria-hidden="true">
        {Array(6).fill('VOIDFORM — SS 2025 — NOIR EDITORIAL — ').map((t, i) => (
          <span key={i}>{t}</span>
        ))}
      </div>

      <div className="hero__inner">
        {/* Left content */}
        <div className="hero__left">
          <p className="hero__issue reveal delay-1">
            Issue No. 07 — Spring/Summer
          </p>

          <h1 className="hero__headline" ref={headlineRef}>
            <span className="hero__headline-line">{splitText('FORM')}</span>
            <span className="hero__headline-line hero__headline-line--indent">{splitText('& VOID')}</span>
          </h1>

          <div className="hero__meta reveal delay-2">
            <div className="hero__meta-line" />
            <p>Where architecture meets the body.<br />A study in negative space and intention.</p>
          </div>

          <a href="#editorial" className="hero__cta reveal delay-3" data-hover>
            <span>Explore Issue</span>
            <span className="hero__cta-arrow">↗</span>
          </a>
        </div>

        {/* Main image */}
        <div className="hero__image-main reveal-right delay-1">
          <img src="/hero_model.png" alt="Editorial model, oversized structured jacket, monochrome" />
          <div className="hero__image-label">
            <span>01</span>
            <span>COVER STORY</span>
          </div>
        </div>

        {/* Floating accent */}
        <div className="hero__accent" aria-hidden="true">
          <span className="hero__accent-text">2025</span>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="hero__bottom">
        <span className="hero__bottom-text">Scroll to explore</span>
        <div className="hero__scroll-line" aria-hidden="true" />
      </div>
    </section>
  );
}
