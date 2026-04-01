import { useEffect, useRef } from 'react';

export default function Cursor() {
  const cursorRef = useRef(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    let mouseX = 0, mouseY = 0;
    let curX = 0, curY = 0;

    const move = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    const lerp = (a, b, n) => a + (b - a) * n;

    const animate = () => {
      curX = lerp(curX, mouseX, 0.12);
      curY = lerp(curY, mouseY, 0.12);
      if (cursor) {
        cursor.style.left = curX + 'px';
        cursor.style.top = curY + 'px';
      }
      requestAnimationFrame(animate);
    };
    animate();

    document.addEventListener('mousemove', move);

    const hovers = document.querySelectorAll('a, button, [data-hover]');
    hovers.forEach(el => {
      el.addEventListener('mouseenter', () => cursor?.classList.add('hovered'));
      el.addEventListener('mouseleave', () => cursor?.classList.remove('hovered'));
    });

    const darkSections = document.querySelectorAll('[data-dark]');
    // observe dark sections
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) cursor?.classList.add('on-dark');
        else cursor?.classList.remove('on-dark');
      });
    }, { threshold: 0.5 });
    darkSections.forEach(s => obs.observe(s));

    return () => {
      document.removeEventListener('mousemove', move);
      obs.disconnect();
    };
  }, []);

  return <div className="cursor" ref={cursorRef} />;
}
