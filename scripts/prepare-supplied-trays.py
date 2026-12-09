"""Make conservative, repeatable crops of user-supplied tray pictures.

These edits change framing and global tone only. They do not replace food or
establish that the photographed meals were made by Sai Saubhagya.
"""

from pathlib import Path
from PIL import Image, ImageEnhance, ImageOps


ROOT = Path(__file__).resolve().parents[1]
ORIGINALS = ROOT / "resources" / "user-supplied"
OUTPUT = ROOT / "public" / "images" / "candidates"


def tone(image, saturation=0.93, contrast=0.98, brightness=0.99):
    photo = ImageOps.exif_transpose(image).convert("RGB")
    photo = ImageEnhance.Color(photo).enhance(saturation)
    photo = ImageEnhance.Contrast(photo).enhance(contrast)
    photo = ImageEnhance.Brightness(photo).enhance(brightness)
    # Pull back harsh foil and rice highlights without flattening midtones.
    lut = [max(0, min(255, round(v - max(0, v - 205) * 0.08))) for v in range(256)]
    return photo.point(lut * 3)


def save(name, box, result, **adjustments):
    with Image.open(ORIGINALS / name) as image:
        photo = image.crop(box) if box else image.copy()
        retouched = tone(photo, **adjustments)
        retouched.save(OUTPUT / result, "JPEG", quality=90, optimize=True, subsampling=0)
        print(result, retouched.size)


def main():
    OUTPUT.mkdir(parents=True, exist_ok=True)
    save("tray-set-beige-original.png", (130, 0, 1090, 785), "tray-set-beige-review.jpg",
         saturation=0.89, contrast=0.97, brightness=0.99)
    save("tray-set-kitchen-original.png", (215, 25, 755, 475), "tray-set-kitchen-review.jpg",
         saturation=0.92, contrast=0.98, brightness=1.00)
    save("tray-set-wide-original.png", None, "tray-set-wide-review.jpg",
         saturation=0.91, contrast=0.98, brightness=1.00)
    save("tray-set-paneer-original.png", None, "tray-set-paneer-review.jpg",
         saturation=0.87, contrast=0.96, brightness=0.99)


if __name__ == "__main__":
    main()
