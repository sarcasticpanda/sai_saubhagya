# Sai Saubhagya website: start here

This is a React/Vite frontend draft for a Lucknow tiffin and catering business. Orders go through WhatsApp. There is no checkout, backend, or owner dashboard. The layout is ready for review, but business details and photographs need the owner's confirmation before launch.

## Run locally

From this `site` directory:

```bash
npm install
npm run dev
```

Open the localhost address printed by Vite. For a production check, run `npm run build` and `npm run preview`.

## Page structure

Hero, editorial service index, tiffin details, animated handoff, delivery batches, searchable menu, catering, satvik food, journey meals, family story, contact. The gallery and reviews appear only in the local development preview while their content is placeholder material. Enable `publication.galleryReady` and `publication.reviewsReady` in `src/content.js` only after replacing it with approved real content.

The handoff uses all 70 numbered original JPGs. The hands, handle, and green tiffin were registered and extracted together onto plain paper; the old floral backdrop and separate steel SVG are not used. The transparent 900 x 490 desktop WebPs and 640 x 349 phone WebPs are in `public/handover-clean-final/`. The full-resolution PNG masters are in `resources/tiffin_handoff/subject_extracted/`. The original JPGs remain untouched in `resources/tiffin_handoff/`. To regenerate the cutouts, run `python scripts/extract_handoff_subject.py`. To re-trim stray detached pixels without rerunning the extraction, run `python scripts/extract_handoff_subject.py --clean-existing`. All 70 frames now follow native scrolling in both directions over a short, unpinned range; the optional replay button plays them in 1.6 seconds and yields immediately to scrolling. Reduced-motion visitors see frame 35 as a still.

## What the owner needs to supply or confirm

1. Real photos named in `public/images/README.txt`, especially food, family, catering, satvik thali, and social-sharing photos.
2. Actual customer reviews and permission to publish them. Current reviews are placeholders.
3. Exact tiffin contents, menu prices, catering dishes, delivery localities, service times, and advance-order notice.
4. Public phone numbers, email, Maps listing, and business address.
5. Final domain and deployment account.

Most copy, prices, messages, and contact details live in `src/content.js`. SEO metadata and LocalBusiness structured data live separately in `index.html`; keep those in sync.

## Key files

- `src/App.jsx`: section order and production visibility.
- `src/content.js`: business copy and publication flags.
- `src/components/Handover.jsx`: 70-frame cutout playback.
- `scripts/extract_handoff_subject.py`: reproducible source extraction.
- `public/handover-clean-final/`: served desktop and phone frames.
- `public/images/`: drop point for future business photos.
- `../PROJECT_INIT.md`: project status and launch checklist.

Do not publish while placeholder prices, photos, reviews, or operational promises remain unverified.
