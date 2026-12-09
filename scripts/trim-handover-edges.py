"""Remove bright extraction specks at the silhouette edge of all 70 poses.

The original frame art stays untouched in handover-clean-final. This script
only removes near-white pixels in a five-pixel band around each alpha edge;
it does not redraw the hands or tiffin.
"""

from pathlib import Path

import cv2
import numpy as np
from PIL import Image


PUBLIC = Path(__file__).resolve().parents[1] / "public"
SOURCE = PUBLIC / "handover-clean-final"
OUTPUT = PUBLIC / "handover-trimmed"


def trim(source, destination):
    with Image.open(source) as frame:
        pixels = np.array(frame.convert("RGBA"))
    alpha = pixels[:, :, 3]
    distance = cv2.distanceTransform((alpha > 32).astype("uint8"), cv2.DIST_L2, 3)
    bright_fringe = (distance <= 5) & (pixels[:, :, :3].min(axis=2) > 235)
    alpha[bright_fringe] = 0
    alpha[alpha < 24] = 0
    destination.parent.mkdir(parents=True, exist_ok=True)
    Image.fromarray(pixels, "RGBA").save(destination, "WEBP", quality=88, method=3)


for source in SOURCE.glob("frame_*.webp"):
    trim(source, OUTPUT / source.name)
for source in (SOURCE / "mobile").glob("frame_*.webp"):
    trim(source, OUTPUT / "mobile" / source.name)

print(f"Trimmed {len(list(OUTPUT.rglob('frame_*.webp')))} frames")
