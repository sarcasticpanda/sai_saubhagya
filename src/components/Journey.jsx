import { useRef } from 'react';
import { gsap, useGSAP, REDUCED } from '../lib/gsapSetup';
import { journey, waMessages } from '../content';
import { wa } from '../lib/links';

/**
 * A dabba travels along a motion path as you scroll — the section is literally
 * about food that moves.
 */
export default function Journey() {
  const root = useRef(null);

  useGSAP(
    () => {
      if (REDUCED) return;

      gsap.fromTo(
        '.rail-draw',
        { drawSVG: '0%' },
        {
          drawSVG: '100%',
          ease: 'none',
          scrollTrigger: { trigger: root.current, start: 'top 75%', end: 'bottom 65%', scrub: 0.6 },
        }
      );

      gsap.to('.travel-box', {
        ease: 'none',
        motionPath: {
          path: '#railPath',
          align: '#railPath',
          alignOrigin: [0.5, 0.9],
          autoRotate: true,
        },
        scrollTrigger: { trigger: root.current, start: 'top 75%', end: 'bottom 65%', scrub: 0.6 },
      });

      gsap.from('.journey-item', {
        y: 30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.09,
        ease: 'lid',
        scrollTrigger: { trigger: '.journey-items', start: 'top 88%' },
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} className="section relative overflow-hidden bg-paper2">
      <div className="wrap">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-end">
          <div>
            <p className="eyebrow">{journey.kicker}</p>
            <h2 className="mt-4 display text-[13vw] leading-[0.88] text-ink sm:text-[9vw] lg:text-[4.4vw]">
              {journey.heading}
            </h2>
          </div>
          <p className="max-w-lg text-[15px] leading-relaxed text-ink2 sm:text-[17px]">{journey.body}</p>
        </div>

        {/* the rail */}
        <div className="relative mt-12 h-36 sm:h-44">
          <svg viewBox="0 0 1200 200" className="absolute inset-0 h-full w-full" fill="none" preserveAspectRatio="none">
            <path
              id="railPath"
              className="rail-draw"
              d="M0 150 C 200 150, 260 60, 460 60 S 720 150, 900 150 S 1120 70, 1200 70"
              stroke="#9A7526"
              strokeWidth="2"
              strokeDasharray="10 8"
            />
          </svg>
          <div className="travel-box absolute left-0 top-0">
            <div className="steelface h-9 w-11 rounded-md border border-line shadow-md" />
            <div className="mx-auto -mt-[3px] h-1 w-6 rounded-full bg-steel2" />
          </div>
        </div>

        <ul className="journey-items mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {journey.items.map((t) => (
            <li key={t} className="journey-item card-plain px-5 py-5 text-[14px] leading-relaxed text-ink2">
              {t}
            </li>
          ))}
        </ul>

        <a href={wa(waMessages.journey)} target="_blank" rel="noreferrer" className="btn btn-ghost mt-9">
          Pre-book journey food
        </a>
      </div>
    </section>
  );
}
