import { useEffect, useRef, useState } from 'react';
import { catering, waMessages } from '../content';
import { wa } from '../lib/links';
import FluidImage from './FluidImage';

const ACCENT = {
  turmeric: { text: 'text-marigold', border: 'border-marigold/40' },
  brass: { text: 'text-brass', border: 'border-brass/40' },
  chilli: { text: 'text-chilli', border: 'border-chilli/40' },
  leaf2: { text: 'text-leaf', border: 'border-leaf/40' },
};

const railMenus = catering.menus.filter((menu) => menu.id !== 'paratha');
const panelCount = railMenus.length + 1;

export default function Catering() {
  const track = useRef(null);
  const [rail, setRail] = useState({ index: 0, canPrev: false, canNext: true, progress: 0 });

  useEffect(() => {
    const el = track.current;
    if (!el) return undefined;

    const update = () => {
      const max = Math.max(el.scrollWidth - el.clientWidth, 0);
      const left = Math.max(0, Math.min(el.scrollLeft, max));
      const panels = Array.from(el.querySelectorAll('.catering-option'));
      const edge = el.getBoundingClientRect().left;
      const nearest = panels.reduce((best, panel, index) => (
        Math.abs(panel.getBoundingClientRect().left - edge) < Math.abs(panels[best].getBoundingClientRect().left - edge)
          ? index : best
      ), 0);
      const index = max > 0 && left >= max - 3 ? panels.length - 1 : nearest;
      const next = {
        index,
        canPrev: left > 3,
        canNext: left < max - 3,
        progress: max ? left / max : 1,
      };
      setRail((current) => Object.keys(next).every((key) => current[key] === next[key]) ? current : next);
    };

    el.addEventListener('scroll', update, { passive: true });
    const resizeObserver = new ResizeObserver(update);
    resizeObserver.observe(el);
    update();
    return () => {
      el.removeEventListener('scroll', update);
      resizeObserver.disconnect();
    };
  }, []);

  const moveRail = (direction) => {
    const el = track.current;
    if (!el) return;
    const first = el.querySelector('.catering-option');
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
    const step = (first?.getBoundingClientRect().width || el.clientWidth) + gap;
    el.scrollBy({
      left: direction * step,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
    });
  };

  const onRailKeyDown = (event) => {
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault();
      moveRail(event.key === 'ArrowRight' ? 1 : -1);
    }
  };

  return (
    <section id="catering" className="catering-section bg-paper2">
      <div className="wrap">
        <div className="catering-intro">
          <div>
            <h2 className="display text-[12vw] leading-[0.88] text-ink sm:text-[8vw] lg:text-[5vw]">
              {catering.heading}
            </h2>
            <p className="mt-7 max-w-2xl text-[16px] leading-relaxed text-ink2 sm:text-[18px]">{catering.intro}</p>
          </div>
          <aside className="catering-enquiry">
            <span className="eyebrow">Made for your occasion</span>
            <p>Have a date and guest count in mind? Tell us the dishes you want, and we’ll plan a menu with you.</p>
            <a href={wa(waMessages.catering)} target="_blank" rel="noreferrer">Ask for a quote <span aria-hidden="true">→</span></a>
          </aside>
        </div>

        <div className="catering-rail-head">
          <p>Explore the catering menus <span aria-hidden="true">—</span> swipe or use the arrows</p>
          <div className="catering-rail-controls">
            <span className="catering-rail-count" aria-live="polite">
              {String(rail.index + 1).padStart(2, '0')} / {String(panelCount).padStart(2, '0')}
            </span>
            <button type="button" onClick={() => moveRail(-1)} disabled={!rail.canPrev} aria-label="Previous catering menu">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="M19 12H5m7-7-7 7 7 7" /></svg>
            </button>
            <button type="button" onClick={() => moveRail(1)} disabled={!rail.canNext} aria-label="Next catering menu">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="M5 12h14m-7-7 7 7-7 7" /></svg>
            </button>
          </div>
        </div>

        <div
          ref={track}
          className="catering-rail"
          role="region"
          aria-label="Catering menu options"
          tabIndex={0}
          onKeyDown={onRailKeyDown}
        >
          {railMenus.map((menu) => {
            const accent = ACCENT[menu.accent] || ACCENT.turmeric;
            return (
              <article key={menu.id} className="catering-option group">
                <FluidImage src={menu.image} alt={menu.imageAlt} motif="catering" className="catering-option-photo" />
                <div className="catering-option-content">
                  <h3 className={`catering-option-title ${accent.text}`}>{menu.name}</h3>
                  <p className="catering-option-context">{menu.for}</p>
                  <ul className="catering-option-dishes">
                    {menu.dishes.map((dish) => (
                      <li key={dish} className={accent.border}>{dish}</li>
                    ))}
                  </ul>
                  <div className="catering-option-footer">
                    <span>{menu.price}</span>
                    <a href={wa(waMessages.cateringMenu(menu.name))} target="_blank" rel="noreferrer">
                      Get a quote <span aria-hidden="true">↗</span>
                    </a>
                  </div>
                </div>
              </article>
            );
          })}

          <article className="catering-option catering-option--facts">
            <div className="catering-option-content">
              <h3 className="catering-option-title text-ink">A gathering of your own</h3>
              <p className="catering-facts-intro">Tell us the occasion, guest count and the food you have in mind. We will plan the details together.</p>
              <dl className="catering-facts-list">
                {catering.facts.map(([label, value]) => (
                  <div key={label}>
                    <dt>{label}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
              <a href={wa(waMessages.catering)} target="_blank" rel="noreferrer" className="btn btn-fill mt-auto">
                Talk about your event
              </a>
            </div>
          </article>
        </div>

        <div className="catering-rail-foot">
          <progress value={rail.progress} max="1" aria-label="Catering menu scroll progress" />
          <p>Serving examples; we confirm the dishes and presentation with your quote.</p>
        </div>

      </div>
    </section>
  );
}
