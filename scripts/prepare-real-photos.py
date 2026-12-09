"""Crop and lightly correct Sai Saubhagya's original listing photographs.

This keeps the photographed food intact: no generated food, invented portions,
background replacement, or attempt to reconstruct missing detail.
"""

from pathlib import Path

from PIL import Image, ImageEnhance, ImageFilter, ImageOps


ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "resources" / "listing-references"
OUTPUT = ROOT / "public" / "images"


def prepare(name, destination, crop=None, brightness=1.0, contrast=1.0, color=1.0, sharp_radius=1.15, sharp_percent=85):
    with Image.open(SOURCE / name) as source:
        photo = source.convert("RGB")
        if crop:
            photo = photo.crop(crop)
        photo = ImageEnhance.Brightness(photo).enhance(brightness)
        photo = ImageEnhance.Contrast(photo).enhance(contrast)
        photo = ImageEnhance.Color(photo).enhance(color)
        photo = photo.filter(ImageFilter.UnsharpMask(radius=sharp_radius, percent=sharp_percent, threshold=3))
        photo.save(OUTPUT / destination, "JPEG", quality=87, optimize=True, subsampling=0)
        print(f"{destination}: {photo.width}x{photo.height}")


# The original gobi promo puts its old price and copy above y=530. This crop
# shows only the photograph and keeps the parathas and gravy together.
prepare("owner-gobi-poster.jpg", "sai-gobi-paratha.jpg", crop=(0, 550, 1080, 1080), brightness=1.06, contrast=1.04)

# The owner's actual packed meal. Keep the food and serving tray, with a small
# trim to remove the blurred frame edges.
prepare("owner-paratha-plate.jpg", "sai-paratha-meal.jpg", crop=(32, 42, 1510, 860), brightness=1.05, contrast=1.04, color=1.03)

# The original has shallow focus at the outer edge. Frame the sharper centre
# for the oval evening panel; mild sharpening cannot restore blurred detail.
prepare("owner-paratha-plate.jpg", "sai-paratha-meal-focus.jpg", crop=(285, 5, 1280, 895), brightness=1.04, contrast=1.035, sharp_radius=0.75, sharp_percent=125)

# Trim the coffee-shop wall sign and unused counter below the actual tiffins.
prepare("owner-tiffins.jpg", "sai-tiffin-service.jpg", crop=(0, 365, 1204, 1290), brightness=1.07, contrast=1.05, color=0.97)
prepare("owner-tiffins.jpg", "sai-tiffin-carriers.jpg", crop=(0, 320, 760, 1030), brightness=1.07, contrast=1.04, color=0.97)
prepare("owner-tiffins.jpg", "sai-tiffin-meal.jpg", crop=(310, 690, 1204, 1290), brightness=1.07, contrast=1.04, color=0.97)

with Image.open(OUTPUT / "sai-paratha-meal.jpg") as meal:
    ImageOps.fit(meal, (1200, 630), method=Image.Resampling.LANCZOS).save(
        OUTPUT / "og-cover.jpg", "JPEG", quality=85, optimize=True
    )
    print("og-cover.jpg: 1200x630")
