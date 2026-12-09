/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        /* ---- surfaces ---------------------------------------------------
           The page is warm paper, not black. Food photographed in a home
           kitchen sits on this the way it sits on a tablecloth.            */
        paper: '#FDFAF3', // page background
        paper2: '#F6EFE1', // alternating band
        paper3: '#EFE6D3', // cards, chips

        /* ---- ink --------------------------------------------------------
           Warm brown-black. Never pure #000 — it reads cold against food. */
        ink: '#241D14', // headings, primary text
        ink2: '#4A4033', // body text
        muted: '#7C7060', // captions, labels
        line: '#E3D9C6', // hairlines

        /* ---- food accents ----------------------------------------------- */
        turmeric: '#E8A317', // yellow — highlights, numbers, underlines
        marigold: '#B94C0B', // deep terracotta: readable on paper and with cream button text
        chilli: '#BE3D26', // red — used sparingly
        leaf: '#2E6B41', // deep green — satvik, trust marks
        leaf2: '#6BA544', // fresh green
        brass: '#9A7526', // eyebrows, rules

        /* ---- steel — the dabba stays metal ------------------------------ */
        steel: '#AEB6BD',
        steel2: '#6E767D',

        /* ---- night ------------------------------------------------------
           The ONLY dark surface on the site, and it is indigo rather than
           black so it reads as an evening sky instead of a dark theme.     */
        night: '#161F2E',
        night2: '#1F2A3C',
      },
      fontFamily: {
        display: ['"Instrument Serif"', 'Georgia', 'serif'],
        sans: ['"Instrument Sans"', 'system-ui', 'sans-serif'],
        deva: ['"Noto Serif Devanagari"', 'serif'],
      },
      letterSpacing: {
        tightest: '-0.055em',
      },
    },
  },
  plugins: [],
};
