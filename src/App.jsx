import { useEffect, useRef } from 'react';
import { ScrollTrigger } from './lib/gsapSetup';

import Nav from './components/Nav';
import Hero from './components/Hero';
import KitchenNote from './components/KitchenNote';
import OfferPaths from './components/OfferPaths';
import Batches from './components/Batches';
import Handover from './components/Handover';
import Tiffin from './components/Tiffin';
import WhoWeCookFor from './components/WhoWeCookFor';
import Menu from './components/Menu';
import Catering from './components/Catering';
import Satvik from './components/Satvik';
import Journey from './components/Journey';
import Gallery from './components/Gallery';
import Reviews from './components/Reviews';
import Story from './components/Story';
import Contact from './components/Contact';
import Footer from './components/Footer';

import { publication, waMessages } from './content';
import { wa } from './lib/links';

export default function App() {
  const orderDock = useRef(null);

  useEffect(() => {
    let active = true;
    document.fonts?.ready.then(() => { if (active) ScrollTrigger.refresh(); });
    return () => { active = false; };
  }, []);

  useEffect(() => {
    const dock = orderDock.current;
    const heroOrder = document.querySelector('#top .hero-cta.btn-fill');
    if (!dock || !heroOrder) return undefined;

    const observer = new IntersectionObserver(([entry]) => {
      const hidden = entry.isIntersecting;
      dock.classList.toggle('order-dock--hidden', hidden);
      dock.inert = hidden;
      dock.setAttribute('aria-hidden', String(hidden));
    }, { threshold: 0.15 });
    observer.observe(heroOrder);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="grain">
      <a href="#main-content" className="skip-link">Skip to content</a>
      <Nav />

      {/* Clear the small-screen order button without reserving space on tablets. */}
      <main id="main-content" tabIndex={-1} className="w-full max-w-full overflow-x-hidden pb-24 sm:pb-0">
        <Hero />
        <KitchenNote />
        <OfferPaths />
        <Handover />
        <Tiffin />
        <WhoWeCookFor />
        <Batches />
        <Menu />
        <Catering />
        <Satvik />
        <Journey />
        {publication.galleryReady && <Gallery />}
        {publication.reviewsReady && <Reviews />}
        <Story />
        <Contact />
      </main>
      <Footer />

      {/* Thumb-reachable order action on phones once the hero action has passed. */}
      <div
        ref={orderDock}
        inert
        aria-hidden="true"
        className="order-dock order-dock--hidden pointer-events-none fixed inset-x-0 bottom-0 z-40 flex justify-center pb-[max(1rem,env(safe-area-inset-bottom))] pt-3 sm:hidden"
      >
        <a
          href={wa(waMessages.general)}
          target="_blank"
          rel="noreferrer"
          className="order-floating pointer-events-auto flex items-center gap-2 rounded-full bg-marigold px-6 py-3.5
                     text-[12px] font-medium uppercase tracking-[0.14em] text-paper shadow-[0_10px_30px_rgba(36,29,20,0.25)]"
        >
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
            <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91C21.96 6.45 17.5 2 12.04 2Zm5.8 14.06c-.24.68-1.4 1.3-1.94 1.35-.5.05-.97.23-3.26-.68-2.74-1.08-4.48-3.87-4.62-4.05-.13-.18-1.1-1.46-1.1-2.79s.7-1.98.95-2.25c.24-.27.53-.34.7-.34.18 0 .35 0 .5.01.16.01.38-.06.6.46.23.55.77 1.9.84 2.04.07.14.11.3.02.48-.09.18-.14.29-.27.45-.13.16-.28.35-.4.47-.13.13-.27.28-.12.55.16.27.7 1.15 1.5 1.86 1.04.92 1.9 1.2 2.18 1.34.27.13.43.11.6-.07.16-.18.68-.79.86-1.06.18-.27.36-.22.6-.13.25.09 1.58.74 1.85.88.27.13.45.2.52.31.07.11.07.63-.17 1.31Z" />
          </svg>
          Order on WhatsApp
        </a>
      </div>
    </div>
  );
}
