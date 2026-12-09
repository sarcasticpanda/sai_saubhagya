"""Keep the original handoff subject together while removing the backdrop.

The hand matte is from the owner's earlier extraction. The tiffin is taken
from the same numbered JPG, never replaced with another illustration. This
keeps the grip, handle and moving container registered frame by frame.
"""

from __future__ import annotations

import argparse
from pathlib import Path

import cv2
import numpy as np
from PIL import Image


SITE = Path(__file__).resolve().parents[1]
SOURCE = SITE / "resources" / "tiffin_handoff"
EXTRACTED = SOURCE / "subject_extracted"
WEB = SITE / "public" / "handover-clean-final"
KEY_FRAMES = np.array([1, 25, 35, 45, 55, 60, 65, 70])
BODY_CENTRES = np.array([553, 553, 575, 646, 750, 837, 920, 961])
GRIP_CENTRES = np.array([575, 575, 605, 665, 770, 835, 905, 940])


def green_pixels(bgr: np.ndarray) -> np.ndarray:
    blue, green, red = cv2.split(bgr.astype(np.int16))
    return ((green - red > 5) & (green - blue > 7) & (green > 32)).astype(np.uint8)


def refine_arm(source: np.ndarray, shifted: np.ndarray) -> np.ndarray:
    """Snap a registered matte to the original drawing's contour."""
    points = cv2.findNonZero(np.uint8(shifted > 12))
    if points is None:
        return shifted
    x, y, w, h = cv2.boundingRect(points)
    x0, y0 = max(0, x - 28), max(0, y - 28)
    x1 = min(source.shape[1], x + w + 28)
    y1 = min(source.shape[0], y + h + 28)
    roi = shifted[y0:y1, x0:x1]
    hard = np.uint8(roi > 120)
    core = cv2.erode(hard, np.ones((11, 11), np.uint8))
    fringe = cv2.dilate(hard, np.ones((23, 23), np.uint8))
    labels = np.full(roi.shape, cv2.GC_BGD, np.uint8)
    labels[fringe > 0] = cv2.GC_PR_BGD
    labels[hard > 0] = cv2.GC_PR_FGD
    labels[core > 0] = cv2.GC_FGD
    background = np.zeros((1, 65), np.float64)
    foreground = np.zeros((1, 65), np.float64)
    cv2.grabCut(source[y0:y1, x0:x1], labels, None, background, foreground,
                3, cv2.GC_INIT_WITH_MASK)
    selected = np.uint8((labels == cv2.GC_FGD) | (labels == cv2.GC_PR_FGD)) * 255
    selected = cv2.GaussianBlur(selected, (3, 3), 0.55)
    result = np.zeros_like(shifted)
    result[y0:y1, x0:x1] = selected
    return result


def filter_left_arm_color(source: np.ndarray, alpha: np.ndarray) -> np.ndarray:
    """Reject white backdrop caught by a displaced earlier hand silhouette."""
    blue, green, red = cv2.split(source.astype(np.int16))
    olive = (green - red > 2) & (green - blue > 4)
    skin = (red - green > 35) & (red - blue > 60)
    colored = np.uint8(olive | skin) * 255
    colored = cv2.morphologyEx(colored, cv2.MORPH_CLOSE,
                               np.ones((9, 9), np.uint8))
    colored = cv2.dilate(colored, np.ones((5, 5), np.uint8))
    colored = np.minimum(alpha, colored)
    count, labels, stats, _ = cv2.connectedComponentsWithStats(np.uint8(colored > 25))
    if count <= 1:
        return colored
    main = max(range(1, count), key=lambda index: stats[index, cv2.CC_STAT_AREA])
    region = cv2.dilate(np.uint8(labels == main), np.ones((3, 3), np.uint8))
    return np.minimum(colored, region * 255)


def register_hands(source: np.ndarray, hands: np.ndarray, number: int) -> np.ndarray:
    """Align the previous transparent hand mattes to the numbered source art.

    Those mattes came from a different render of the sequence. Their RGB and
    alpha cannot simply be resized and pasted over these JPGs: the mismatch
    exposes strips of the old illustrated backdrop. Register each arm by its
    skin-colour pixels, then use its matte only as a local GrabCut guide.
    """
    height, width = source.shape[:2]
    hand_rgb = cv2.resize(hands[:, :, :3], (width, height), interpolation=cv2.INTER_AREA)
    hand_alpha = cv2.resize(hands[:, :, 3], (width, height), interpolation=cv2.INTER_AREA)
    binary = np.uint8(hand_alpha > 128)
    count, labels, stats, _ = cv2.connectedComponentsWithStats(binary)
    output = np.zeros((height, width), np.uint8)
    for side in ("left", "right"):
        candidates = [
            index for index in range(1, count)
            if stats[index, cv2.CC_STAT_AREA] > 500
            and (stats[index, cv2.CC_STAT_LEFT] < 4 if side == "left"
                 else stats[index, cv2.CC_STAT_LEFT] + stats[index, cv2.CC_STAT_WIDTH] > width - 4)
        ]
        if not candidates:
            continue
        component = max(candidates, key=lambda index: stats[index, cv2.CC_STAT_AREA])
        component_mask = np.uint8(labels == component) * hand_alpha
        blue, green, red = cv2.split(hand_rgb.astype(np.int16))
        skin = (red - green > 45) & (red - blue > 70) & (component_mask > 128)
        points = cv2.findNonZero(np.uint8(skin))
        if points is None:
            continue
        x, y, w, h = cv2.boundingRect(points)
        # Compare skin only. Cream sleeves and sage sleeves can resemble the
        # decorative source background; the hand interiors are distinctive.
        down = 2
        template = cv2.resize(hand_rgb[y:y+h, x:x+w], (max(1, w//down), max(1, h//down)))
        match_mask = cv2.resize(np.uint8(skin[y:y+h, x:x+w]) * 255,
                                (template.shape[1], template.shape[0]),
                                interpolation=cv2.INTER_NEAREST)
        search_source = cv2.resize(source, (width//down, height//down))
        pad = 60
        padded = cv2.copyMakeBorder(search_source, pad, pad, pad, pad,
                                    cv2.BORDER_CONSTANT, value=(250, 250, 250))
        sx, sy = x//down, y//down
        search = padded[sy:sy + template.shape[0] + 2*pad,
                        sx:sx + template.shape[1] + 2*pad]
        score = cv2.matchTemplate(search, template, cv2.TM_SQDIFF_NORMED,
                                  mask=match_mask)
        _, _, location, _ = cv2.minMaxLoc(score)
        dx, dy = (location[0] - pad) * down, (location[1] - pad) * down
        shifted = cv2.warpAffine(component_mask,
                                np.float32([[1, 0, dx], [0, 1, dy]]),
                                (width, height), flags=cv2.INTER_LINEAR)
        if side == "right" and number < 9:
            continue
        shifted = refine_arm(source, shifted)
        if side == "left":
            shifted = filter_left_arm_color(source, shifted)
        output = np.maximum(output, shifted)
        print(f"  {number:03d} {side}: shift ({dx:+d},{dy:+d})")
    return output


def tiffin_body(bgr: np.ndarray, centre: int) -> np.ndarray:
    """Seed a tight foreground region and let GrabCut settle its outer edge."""
    height, width = bgr.shape[:2]
    left, right = max(0, centre - 150), min(width, centre + 150)
    top, bottom = 305, 665
    roi = bgr[top:bottom, left:right]
    labels = np.full(roi.shape[:2], cv2.GC_BGD, np.uint8)
    cx = centre - left
    cv2.rectangle(labels, (cx - 145, 312 - top), (cx + 145, 660 - top), cv2.GC_PR_FGD, -1)
    cv2.rectangle(labels, (cx - 78, 385 - top), (cx + 78, 605 - top), cv2.GC_FGD, -1)
    cv2.ellipse(labels, (cx, 365 - top), (76, 22), 0, 0, 360, cv2.GC_FGD, -1)
    background = np.zeros((1, 65), np.float64)
    foreground = np.zeros((1, 65), np.float64)
    cv2.grabCut(roi, labels, None, background, foreground, 4, cv2.GC_INIT_WITH_MASK)
    raw = np.where((labels == cv2.GC_FGD) | (labels == cv2.GC_PR_FGD), 255, 0).astype(np.uint8)
    raw[:23] = 0
    raw[355:] = 0
    count, components, stats, centroids = cv2.connectedComponentsWithStats(raw)
    choices = [
        i for i in range(1, count)
        if stats[i, cv2.CC_STAT_AREA] > 1000 and abs(centroids[i, 0] - cx) < 80
    ]
    if not choices:
        raise ValueError(f"Could not isolate tiffin body near x={centre}")
    main = max(choices, key=lambda i: stats[i, cv2.CC_STAT_AREA])
    selected = np.where(components == main, 255, 0).astype(np.uint8)
    contours, _ = cv2.findContours(selected, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
    filled = np.zeros_like(selected)
    cv2.drawContours(filled, contours, -1, 255, cv2.FILLED)
    # A fixed silhouette guard stops same-colour floral shapes from joining
    # the lower edge as the container crosses the decorated source backdrop.
    for y in range(filled.shape[0]):
        if y < 40:
            limit = np.interp(y, [15, 40], [50, 120])
        else:
            limit = 123
        limit = round(limit)
        filled[y, : max(0, cx - limit)] = 0
        filled[y, min(filled.shape[1], cx + limit + 1) :] = 0
    output = np.zeros((height, width), np.uint8)
    output[top:bottom, left:right] = cv2.GaussianBlur(filled, (3, 3), 0.6)
    # The source's peach circles can touch the vessel on its right edge.
    blue, green, red = cv2.split(bgr.astype(np.int16))
    peach = (red - green > 19) & (red - blue > 24)
    output[445:] = np.where(peach[445:], 0, output[445:])
    return output


def clean_withdrawing_hand(source: np.ndarray, alpha: np.ndarray, number: int) -> np.ndarray:
    """Exclude the peach decoration next to the giver's departing hand."""
    if number < 63:
        return alpha
    blue, green, red = cv2.split(source.astype(np.int16))
    skin = (red - green > 60) & (red - blue > 88)
    sleeve = (green - red > 5) & (green - blue > 7)
    color = np.uint8((skin | sleeve) * 255)
    color = cv2.morphologyEx(color, cv2.MORPH_CLOSE, np.ones((15, 15), np.uint8))
    contours, _ = cv2.findContours(color[:, :430], cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
    region = np.zeros_like(alpha)
    for contour in contours:
        if cv2.contourArea(contour) > 500:
            cv2.drawContours(region[:, :430], [contour], -1, 255, cv2.FILLED)
    region = cv2.dilate(region, np.ones((5, 5), np.uint8), iterations=1)
    alpha[:, :430] = np.minimum(alpha[:, :430], region[:, :430])
    if number >= 68:
        alpha[:, :430] = 0
    elif number >= 66:
        alpha[:, :430] = np.uint8(alpha[:, :430] * (68 - number) / 3)
    return alpha


def tiffin_handle(bgr: np.ndarray, centre: int, grip: int) -> np.ndarray:
    height, width = bgr.shape[:2]
    green = green_pixels(bgr)
    mask = np.zeros((height, width), np.uint8)
    for y in range(167, 521):
        if y <= 280:
            fraction = np.interp(y, [167, 280], [0, 0.68])
        elif y <= 360:
            fraction = np.interp(y, [280, 360], [0.68, 0.95])
        elif y <= 427:
            fraction = np.interp(y, [360, 427], [0.95, 1])
        else:
            fraction = 1
        left = round(grip + ((centre - 122) - grip) * fraction)
        right = round(grip + ((centre + 122) - grip) * fraction)
        for x in (left, right):
            start = max(0, x - 29)
            stop = min(width, x + 30)
            mask[y, start:stop] = green[y, start:stop] * 255
    mask = cv2.dilate(mask, np.ones((3, 3), np.uint8), iterations=1)
    return cv2.GaussianBlur(mask, (3, 3), 0.55)


def trim_isolated_pixels(alpha: np.ndarray) -> np.ndarray:
    """Remove detached matte islands without shaving the actual hand or dabba.

    Every subject part is far larger than 1,200 pixels at master resolution.
    Small disconnected pieces are backdrop marks accidentally admitted by
    the colour-guided handle/hand extraction. Dilating the retained islands
    by one pixel keeps their soft antialiased edges intact.
    """
    count, labels, stats, _ = cv2.connectedComponentsWithStats(
        np.uint8(alpha > 16), connectivity=8
    )
    retained = np.zeros_like(alpha)
    for component in range(1, count):
        if stats[component, cv2.CC_STAT_AREA] >= 1200:
            retained[labels == component] = 255
    retained = cv2.dilate(retained, np.ones((3, 3), np.uint8))
    return np.where(retained > 0, alpha, 0).astype(np.uint8)


def save_exports(image: Image.Image, name: str) -> None:
    EXTRACTED.mkdir(parents=True, exist_ok=True)
    (WEB / "mobile").mkdir(parents=True, exist_ok=True)
    image.save(EXTRACTED / f"{name}.png", compress_level=1)
    image.resize((900, 490), Image.Resampling.LANCZOS).save(
        WEB / f"{name}.webp", "WEBP", quality=83, method=3
    )
    image.resize((640, 349), Image.Resampling.LANCZOS).save(
        WEB / "mobile" / f"{name}.webp", "WEBP", quality=78, method=3
    )


def clean_existing_frame(number: int) -> None:
    """Re-export an existing master without running the costly GrabCut pass."""
    name = f"frame_{number:03d}"
    master = EXTRACTED / f"{name}.png"
    if not master.exists():
        raise FileNotFoundError(f"Missing extracted master: {master}")
    rgba = np.array(Image.open(master).convert("RGBA"))
    rgba[:, :, 3] = trim_isolated_pixels(rgba[:, :, 3])
    save_exports(Image.fromarray(rgba), name)


def extract_frame(number: int) -> None:
    name = f"frame_{number:03d}"
    source = cv2.imread(str(SOURCE / f"{name}.jpg"), cv2.IMREAD_COLOR)
    hands = cv2.imread(str(SOURCE / "extracted" / f"{name}.png"), cv2.IMREAD_UNCHANGED)
    if source is None or hands is None or hands.shape[2] != 4:
        raise FileNotFoundError(f"Missing source or hand matte for {name}")
    height, width = source.shape[:2]
    hand_alpha = register_hands(source, hands, number)
    hand_alpha[hand_alpha < 26] = 0
    hand_alpha = clean_withdrawing_hand(source, hand_alpha, number)
    centre = round(np.interp(number, KEY_FRAMES, BODY_CENTRES))
    grip = round(np.interp(number, KEY_FRAMES, GRIP_CENTRES))
    body_alpha = tiffin_body(source, centre)
    handle_alpha = tiffin_handle(source, centre, grip)
    subject_alpha = trim_isolated_pixels(
        np.maximum.reduce((hand_alpha, body_alpha, handle_alpha))
    )
    rgba = cv2.cvtColor(source, cv2.COLOR_BGR2RGBA)
    rgba[:, :, 3] = subject_alpha
    image = Image.fromarray(rgba).crop((60, 80, 1180, 690))
    save_exports(image, name)


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("frames", nargs="*", type=int, help="Frame numbers; default is all 70")
    parser.add_argument("--skip-existing", action="store_true")
    parser.add_argument("--clean-existing", action="store_true",
                        help="Remove detached pixels from existing PNG masters and re-export")
    args = parser.parse_args()
    frames = args.frames or range(1, 71)
    for frame in frames:
        if not 1 <= frame <= 70:
            raise ValueError(f"Frame must be 1..70: {frame}")
        name = f"frame_{frame:03d}.webp"
        if args.skip_existing and (WEB / name).exists() and (WEB / "mobile" / name).exists():
            continue
        if args.clean_existing:
            clean_existing_frame(frame)
            print(f"Cleaned {frame:03d}")
        else:
            extract_frame(frame)
            print(f"Extracted {frame:03d}")
