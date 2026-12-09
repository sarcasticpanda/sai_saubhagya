import { useEffect, useState } from 'react';
import { business, publication, waMessages } from '../content';
import { wa } from '../lib/links';

const BASE_LINKS = [
  ['Tiffin', '#tiffin'],
  ['Full Menu', '#menu'],
  ['Catering', '#catering'],
  ['Satvik', '#satvik'],
  ['Our story', '#story'],
];

export default function Nav() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const links = publication.galleryReady
    ? [...BASE_LINKS.slice(0, 4), ['Gallery', '#gallery'], BASE_LINKS[4]]
    : BASE_LINKS;

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const previous = document.body.style.overflow;
    if (open) document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = previous; };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  return (
    <>
      <header
        className={`site-nav fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-300 ${
          solid ? 'site-nav--solid border-b border-line bg-paper/95' : 'site-nav--top bg-transparent'
        }`}
      >
        <nav className="wrap flex items-center justify-between py-3.5">
          {/* items-center, not items-baseline — baseline alignment plus the
              Devanagari ascender is what was pushing the ौ matra out of view */}
          <a href="#top" className="brand-lockup group flex shrink-0 flex-col items-start" aria-label={`${business.name}, back to top`}>
            <span className="brand-name whitespace-nowrap font-display tracking-tight text-ink">{business.name}</span>
            <span className="brand-name-hindi font-deva text-brass transition-colors group-hover:text-marigold">{business.nameHindi}</span>
          </a>

          <ul className="hidden items-center gap-8 lg:flex">
            {links.map(([label, href]) => (
              <li key={href}>
                <a
                  href={href}
                  className="relative font-sans text-[12px] uppercase tracking-[0.16em] text-ink2 transition-colors hover:text-marigold
                             after:absolute after:-bottom-1.5 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-marigold after:transition-transform after:duration-200 hover:after:scale-x-100 focus-visible:after:scale-x-100"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-1.5 sm:gap-3">
            <a
              href={wa(waMessages.general)}
              target="_blank"
              rel="noreferrer"
              className="btn btn-fill hidden !px-3 !py-2.5 text-[11px] sm:inline-flex sm:!px-5"
            >
              WhatsApp
            </a>
            <button
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="menu-toggle flex h-10 w-10 items-center justify-center rounded-full border border-ink/20 lg:hidden"
            >
              <span className="flex flex-col gap-[5px]">
                <span className="block h-px w-4 bg-ink" />
                <span className="block h-px w-4 bg-ink" />
              </span>
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        aria-hidden={!open}
        inert={!open}
        className={`fixed inset-0 z-[70] bg-paper transition-[opacity,transform] duration-300 [transition-timing-function:cubic-bezier(.22,1,.36,1)] lg:hidden ${
          open ? 'pointer-events-auto translate-y-0 opacity-100' : 'pointer-events-none -translate-y-3 opacity-0'
        }`}
      >
        <div className="flex items-center justify-between px-5 py-3.5">
          <span className="font-display text-2xl text-ink">{business.name}</span>
          <button
            onClick={() => setOpen(false)}
            aria-label="Close menu"
            className="menu-toggle flex h-10 w-10 items-center justify-center rounded-full border border-ink/20 text-lg text-ink"
          >
            ×
          </button>
        </div>
        <ul className="mt-6 flex flex-col px-6">
          {links.concat([['Contact', '#contact']]).map(([label, href]) => (
            <li key={href} className="border-b border-line">
              <a onClick={() => setOpen(false)} href={href} className="block py-5 font-display text-4xl text-ink">
                {label}
              </a>
            </li>
          ))}
        </ul>
        <div className="px-6 pt-10">
          <a href={wa(waMessages.general)} target="_blank" rel="noreferrer" className="btn btn-fill w-full">
            Message us on WhatsApp
          </a>
        </div>
      </div>
    </>
  );
}
