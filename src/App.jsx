import { useEffect } from 'react';
import Cursor from './components/Cursor';
import Nav from './components/Nav';
import Hero from './components/Hero';
import About from './components/About';
import Trends from './components/Trends';
import Collection from './components/Collection';
import ShopProducts from './components/ShopProducts';
import EditorialStory from './components/EditorialStory';
import CTA from './components/CTA';
import ClosingVisual from './components/ClosingVisual';
import Footer from './components/Footer';

function useScrollReveal() {
  useEffect(() => {
    const revealEls = document.querySelectorAll(
      '.reveal, .reveal-left, .reveal-right'
    );

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    revealEls.forEach((el) => obs.observe(el));

    return () => obs.disconnect();
  }, []);
}

export default function App() {
  useScrollReveal();

  return (
    <>
      <Cursor />
      <Nav />

      <main id="main-content">
        <Hero />
        <About />
        <Trends />
        <Collection />
        <ShopProducts />
        <EditorialStory />
        <CTA />
        <ClosingVisual />
      </main>

      <Footer />
    </>
  );
}
