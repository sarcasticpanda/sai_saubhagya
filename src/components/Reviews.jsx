import { useRef } from 'react';
import { gsap, useGSAP, Draggable, REDUCED } from '../lib/gsapSetup';
import { reviews, business } from '../content';

export default function Reviews() {
  const root = useRef(null);
  const rail = useRef(null);

  useGSAP(
    () => {
      if (REDUCED) return;
      gsap.from('.rev-card', {
        y: 46,
        opacity: 0,
        duration: 0.85,
        stagger: 0.08,
        ease: 'lid',
        scrollTrigger: { trigger: rail.current, start: 'top 88%' },
      });

      // Drag the row of reviews with real momentum
      const bounds = () => {
        const w = rail.current.scrollWidth - rail.current.parentElement.offsetWidth;
        return { minX: -Math.max(w, 0), maxX: 0 };
      };
      const [drag] = Draggable.create(rail.current, {
        type: 'x',
        inertia: true,
        edgeResistance: 0.9,
        bounds: bounds(),
        cursor: 'grab',
        activeCursor: 'grabbing',
      });
      const onResize = () => drag.applyBounds(bounds());
      window.addEventListener('resize', onResize);
      return () => window.removeEventListener('resize', onResize);
    },
    { scope: root }
  );

  return (
    <section ref={root} className="section relative overflow-hidden bg-paper2">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="eyebrow">In their words</p>
            <h2 className="mt-4 display text-[13vw] leading-[0.88] text-ink sm:text-[9vw] lg:text-[4.4vw]">
              {reviews.heading}
            </h2>
            {import.meta.env.DEV && (
              <p className="mt-3 max-w-md border-l-2 border-marigold pl-3 font-sans text-[11px] uppercase tracking-[0.12em] text-marigold">
                Draft layout only. Replace these with permissioned customer reviews.
              </p>
            )}
          </div>
          <p className="font-sans text-[11px] uppercase tracking-[0.18em] text-muted">Drag to read more →</p>
        </div>
      </div>

      <div className="mt-10 overflow-hidden px-5 sm:px-8">
        <div ref={rail} className="flex w-max gap-4 pb-2">
          {reviews.items.map((r, i) => (
            <blockquote key={i} className="rev-card card-plain flex w-[19rem] shrink-0 flex-col p-7 sm:w-[24rem]">
              <span className="font-display text-6xl leading-none text-marigold/45">&ldquo;</span>
              <p className="mt-1 flex-1 text-[15px] leading-relaxed text-ink2">{r.text}</p>
              <footer className="mt-7 border-t border-line pt-4">
                <p className="font-display text-2xl text-ink">{r.name}</p>
                <p className="mt-0.5 font-sans text-[10px] uppercase tracking-[0.16em] text-muted">{r.meta}</p>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>

      <div className="wrap mt-8">
        <a
          href={business.mapsUrl}
          target="_blank"
          rel="noreferrer"
          className="font-sans text-[11px] uppercase tracking-[0.18em] text-marigold underline-offset-4 hover:underline"
        >
          Read our reviews on Google →
        </a>
      </div>
    </section>
  );
}
