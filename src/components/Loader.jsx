import { useRef } from 'react';
import { gsap, useGSAP, REDUCED } from '../lib/gsapSetup';
import { business } from '../content';

export default function Loader({ onDone }) {
  const root = useRef(null);

  useGSAP(
    () => {
      if (REDUCED) {
        gsap.set(root.current, { display: 'none' });
        onDone?.();
        return;
      }

      /* Paused until the webfonts have landed. The hero splits its headline
         into characters the moment this finishes, and splitting against the
         fallback face measures every box wrong. */
      const tl = gsap.timeline({
        paused: true,
        onComplete: () => {
          gsap.set(root.current, { display: 'none' });
          onDone?.();
        },
      });

      const start = () => tl.play();
      if (document.fonts?.ready) {
        // never let a slow font server hold the page hostage
        Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 2500))]).then(start);
      } else {
        start();
      }

      tl.from('.load-word', { yPercent: 115, duration: 0.9, stagger: 0.08, ease: 'lid' })
        .fromTo('.load-rule', { scaleX: 0 }, { scaleX: 1, duration: 0.9, ease: 'serve' }, 0.25)
        .to('.load-word', { yPercent: -115, duration: 0.6, stagger: 0.05, ease: 'serve' }, 1.15)
        .to('.load-rule', { scaleX: 0, transformOrigin: 'right center', duration: 0.5, ease: 'serve' }, 1.2)
        .to('.load-panel', { yPercent: -100, duration: 0.95, stagger: 0.06, ease: 'lid' }, 1.35);
    },
    { scope: root }
  );

  return (
    <div ref={root} className="fixed inset-0 z-[100]">
      <div className="absolute inset-0 flex">
        {[0, 1, 2, 3, 4].map((i) => (
          <div key={i} className="load-panel h-full flex-1 bg-paper2" />
        ))}
      </div>
      <div className="relative flex h-full flex-col items-center justify-center gap-5 px-6">
        {/* py-2 so the overflow-hidden mask clears the Devanagari matras */}
        <div className="overflow-hidden py-2">
          <p className="load-word font-deva text-3xl text-leaf sm:text-5xl">{business.nameHindi}</p>
        </div>
        <div className="load-rule h-px w-56 origin-left bg-brass/60 sm:w-80" />
        <div className="overflow-hidden py-1">
          <p className="load-word eyebrow">Tiffin &amp; Catering · Lucknow</p>
        </div>
      </div>
    </div>
  );
}
