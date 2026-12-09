HANDOFF SOURCE AND CURRENT EXPORT (12 OCTOBER 2026)
===================================================

frame_001.jpg through frame_070.jpg are the owner's untouched 1280 x 720
illustrated source sequence. The green-sleeved giver passes the same green
tiffin by its handle to the cream-sleeved recipient, then withdraws.

The website serves transparent cutouts from:
  site/public/handover-clean-final/frame_001.webp ... frame_070.webp
  site/public/handover-clean-final/mobile/ (smaller phone versions)

The full-resolution transparent PNG masters are in subject_extracted/.
Regenerate both exports from the original JPGs with:
  cd site
  python scripts/extract_handoff_subject.py

The script registers earlier hand mattes in extracted/ to each numbered JPG,
refines the contours against the source pixels, and takes the tiffin and handle
from that SAME JPG. The older mattes are only guides; the visible pixels in
the final cutouts come from the original numbered JPGs. This matters because
those earlier hand-only mattes drift from the source on some middle frames.
Simply overlaying them exposes floral background and breaks the grip.

Handover.jsx maps all 70 cutouts directly to scroll progress on a transparent
canvas over the paper2 section. Scrolling up rewinds; there is no pin or scroll
interception. The optional replay runs in 1.6 seconds and is cancelled by
manual scrolling. Frame 35 is the still for reduced-motion visitors. Keep the
canvas dimensions (900 x 490) in sync with the export sizes if the crop changes.

The extraction script now removes detached matte islands below 1,200 master
pixels. For existing masters, rerun only this cleanup and rebuild both WebP
sizes with `python scripts/extract_handoff_subject.py --clean-existing`.

Historical exports in public/handover-full/, public/handover-hands/, and
public/handover/ are no longer served. The floral full-frame artwork and the
separate steel SVG tiffin must not be substituted into this scene: the former
brings the unwanted backdrop back, and the latter separates the hands from
their original moving handle.
