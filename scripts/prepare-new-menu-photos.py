"""Archive the supplied December menu images and make restrained web crops.

Only framing and global tone change. No food, portions, or background details
are invented. The originals remain available for future recrops.
"""

from pathlib import Path
from shutil import copy2
from PIL import Image, ImageEnhance, ImageOps


ROOT = Path(__file__).resolve().parents[1]
SOURCE = Path(r"C:\Users\LUNARP~1\AppData\Local\Temp")
ORIGINALS = ROOT / "resources" / "user-supplied" / "menu-dec-2026"
OUTPUT = ROOT / "public" / "images"
IMPORTED = ROOT / "src" / "assets"

# Numbered in the order the user supplied them. The fifth poster duplicates
# the sixth clean plate, so its original is archived but no web crop is made.
PHOTOS = [
    ("57f50317-1990-41e8-819a-e95afb869821", "01-gobi-paratha", "gobi-paratha-serving.jpg", (0, 60, 1448, 1040), .94, 1.00, 1.00),
    ("e5bf4239-e7b9-4bbe-8315-79701a311504", "02-chana-paratha", "chana-paratha-serving.jpg", (0, 0, 1270, 874), .93, .99, 1.00),
    ("ed80b5f5-d579-4b01-a9b9-04cee2828fbb", "03-mixed-thali-bulk", "full-spread-serving.jpg", (0, 0, 1254, 880), .88, .98, 1.00),
    ("5e469b37-584b-45e5-bc71-4994d2ef8a85", "04-aloo-paratha", "aloo-paratha-serving.jpg", (0, 45, 710, 850), .94, 1.00, 1.02),
    ("49c678ec-f9dd-48cf-8dd3-0c645ad6cf6c", "05-tiffin-poster", None, None, 1, 1, 1),
    ("07818542-6adb-44b1-ba61-78828856d833", "06-regular-tiffin-plate", "regular-tiffin-serving.jpg", (0, 0, 1254, 1190), .95, .99, 1.00),
    ("1a55bfd8-ee92-4736-b092-71df1e53d5f5", "07-paneer-thali-plate", "paneer-thali-serving.jpg", (0, 0, 1254, 1254), .92, .99, 1.00),
    ("e404764c-5abe-4309-9ec4-a839eab68ee8", "08-sattu-paratha-poster", "sattu-paratha-serving.jpg", (175, 565, 1254, 1254), .91, .99, 1.00),
    ("e404764c-5abe-4309-9ec4-a839eab68ee8", "08-sattu-paratha-poster", "sattu-paratha-counter.jpg", (0, 640, 1254, 1254), .91, .99, 1.00),
    ("11d76053-5872-4bd4-9408-58c78a45327f", "09-pav-bhaji-bulk", "pav-bhaji-bulk-serving.jpg", (0, 0, 1672, 905), .89, .98, .99),
    ("11d76053-5872-4bd4-9408-58c78a45327f", "09-pav-bhaji-bulk", "pav-bhaji-serving.jpg", (420, 125, 1180, 815), .89, .98, .99),
    ("4424502a-affb-43ef-871c-3c8e59f49010", "10-paneer-paratha-poster", "paneer-paratha-serving.jpg", (0, 545, 1254, 1254), .91, .99, 1.00),
    ("168bee9b-bb9d-4d35-b6ea-3eaf199d07a8", "11-poori-plate", "poori-serving.jpg", (0, 0, 525, 530), .94, 1.00, 1.00),
    ("36c24376-b5a3-46e6-bba4-c3f22ff69b7b", "12-steel-tiffin", "packed-tiffin-serving.jpg", (0, 175, 1086, 1430), .94, .99, 1.00),
    ("bb43debb-b3bb-471a-ad57-09c2aaf5d8c0", "13-sabudana-poori", "sabudana-poori-serving.jpg", (0, 7, 932, 515), .90, .98, 1.00),
    ("04e0055f-4d82-4312-801a-52b46dfee9c9", "14-bulk-packed-meals", "bulk-packed-meals-serving.jpg", (5, 15, 707, 480), .96, 1.02, 1.04),
    ("32a72e2a-74ef-4890-a270-1a5cae16afe2", "15-hero-tiffin", "hero-tiffin-serving.jpg", (0, 0, 1086, 1255), 1.00, 1.00, 1.00),
    ("afdff65b-6e3b-4729-8da8-9496a2a630e1", "16-chana-dal-paratha", "chana-dal-paratha-serving.jpg", (0, 0, 440, 535), 1.00, 1.00, 1.00),
    ("d27b49c8-05f6-43f9-9777-ee9c23cd00f7", "17-special-thali-240", "special-thali-240-serving.jpg", (0, 0, 1686, 933), 1.00, 1.00, 1.00),
    ("672479a5-e88b-483d-8a32-fe0cb97fce3d", "18-laccha-paratha", "laccha-paratha-serving.jpg", (0, 0, 450, 548), 1.00, 1.00, 1.00),
    ("31654482-da46-46b2-9e05-bd1473229706", "19-laccha-paratha-sabzi", "laccha-paratha-combo-serving.jpg", (0, 0, 1136, 1385), 1.00, 1.00, 1.00),
    ("2ce2a80d-74fb-4ef4-9984-cb56eda6e695", "20-aloo-paratha-raita", "aloo-paratha-raita-serving.jpg", (0, 0, 1178, 1335), 1.00, 1.00, 1.00),
    ("324d22e4-e6b8-4340-92ef-88f01c5b5e3b", "21-paneer-paratha-gravy", "paneer-paratha-gravy-serving.jpg", (0, 0, 1668, 943), 1.00, 1.00, 1.00),
    ("a7727b70-c31d-4355-88ac-c1a35b7d6afa", "22-bulk-thali", "bulk-thali-serving.jpg", (0, 0, 856, 1837), 1.00, 1.00, 1.00),
    ("a7aaf8c2-7697-46e4-80a0-db542a4972e9", "23-bulk-party-trays", "bulk-party-trays-serving.jpg", (0, 0, 840, 1871), 1.00, 1.00, 1.00),
    ("bc65769e-7c78-4e24-bb67-9471f47ed0b6", "24-kadhi-rice", "kadhi-rice-serving.jpg", (0, 0, 507, 495), 1.00, 1.00, 1.00),
    ("0a7b76fb-f8da-445a-a0ea-2767a5609f4d", "25-rajma-rice-sweet", "rajma-rice-sweet-serving.jpg", (0, 0, 580, 513), 1.00, 1.00, 1.00),
    ("264391f6-056a-4b8c-b13d-96b9cd7c16e8", "26-chole-rice-sweet", "chole-rice-sweet-serving.jpg", (0, 0, 1333, 1180), 1.00, 1.00, 1.00),
    ("b7284fed-7af6-4516-8229-c442490ea5bb", "27-paneer-manchurian-fried-rice", "paneer-manchurian-fried-rice-serving.jpg", (0, 0, 446, 813), 1.00, 1.00, 1.00),
    ("6b0cb702-e182-44a9-b500-9c4c282cb66c", "28-poori-sabzi", "poori-sabzi-serving.jpg", (0, 0, 525, 530), 1.00, 1.00, 1.00),
    ("3cde7b02-681a-4a04-81fe-68df3761bb5e", "29-fried-dal-fara", "fried-dal-fara-serving.jpg", (0, 0, 1668, 943), 1.00, 1.00, 1.00),
    ("b07d0f6f-d35c-4b0e-99ca-f95d8f9b8cb3", "30-veg-manchurian-rice", "veg-manchurian-rice-serving.jpg", (0, 0, 271, 565), 1.00, 1.00, 1.00),
    ("cfc8aa59-ef71-41dc-b252-2de571bb7dd6", "31-boondi-raita", "boondi-raita-serving.jpg", (0, 0, 191, 172), 1.00, 1.00, 1.00),
    ("374faf6d-3e9f-4b17-a0a7-d23d91be2e05", "32-dal-tadka", "dal-tadka-serving.jpg", (0, 0, 360, 278), 1.00, 1.00, 1.00),
    ("de3d0e78-e0da-4c53-9cbb-bd7497e72c48", "33-veg-chowmein-half", "veg-chowmein-half-serving.jpg", (0, 0, 340, 672), 1.00, 1.00, 1.00),
    ("51070999-2702-43cb-bfea-f4cd7372517c", "34-fried-rice-half", "fried-rice-half-serving.jpg", (0, 0, 350, 662), 1.00, 1.00, 1.00),
    ("b65147c3-786e-4fef-b4dd-4f623e596578", "35-veg-pulao", "veg-pulao-serving.jpg", (0, 0, 505, 526), 1.00, 1.00, 1.00),
    ("ac3a6908-fd02-4570-ae01-3fda7dd061f7", "36-matar-pulao", "matar-pulao-serving.jpg", (0, 0, 490, 482), 1.00, 1.00, 1.00),
    ("500b3c4f-3f31-48d5-8609-6092762d0ac0", "37-jeera-rice", "jeera-rice-serving.jpg", (0, 0, 552, 532), 1.00, 1.00, 1.00),
    ("8e818697-1e02-4868-bf85-9731561059b9", "38-matar-paneer", "matar-paneer-serving.jpg", (0, 0, 381, 660), 1.00, 1.00, 1.00),
    ("d9023333-7b43-4045-81bd-0108185f512e", "39-shahi-paneer", "shahi-paneer-serving.jpg", (0, 0, 618, 611), 1.00, 1.00, 1.00),
    ("72d33007-5861-4e96-9568-b7d5a79e9b41", "40-fruit-curd", "fruit-curd-serving.jpg", (0, 0, 501, 607), 1.00, 1.00, 1.00),
    ("c24e17e6-36fc-4798-b1b7-56a0b909c298", "41-shahi-paneer-confirmation", None, None, 1.00, 1.00, 1.00),
    ("67a4054b-635e-4e36-9c9b-756c699e98ad", "42-paneer-butter-masala", "paneer-butter-masala-serving.jpg", (0, 0, 358, 642), 1.00, 1.00, 1.00),
    ("1d885dcc-d602-4a64-99bb-1d1637eaaa90", "43-chole-rice-sweet-corrected", "chole-rice-sweet-serving.jpg", (0, 0, 497, 527), 1.00, 1.00, 1.00),
    ("5951f2c5-6f16-499a-a0f4-99349c0030be", "44-aloo-paratha-curd", "aloo-paratha-curd-serving.jpg", (0, 0, 1178, 1335), .92, 1.00, 1.00),
    ("37271197-d955-4897-8d98-4474c9dd4a00", "45-party-thali", "party-thali-serving.jpg", (0, 0, 907, 535), 1.00, 1.00, 1.00),
]


def tone(image, saturation, contrast, brightness):
    image = ImageOps.exif_transpose(image).convert("RGB")
    image = ImageEnhance.Color(image).enhance(saturation)
    image = ImageEnhance.Contrast(image).enhance(contrast)
    image = ImageEnhance.Brightness(image).enhance(brightness)
    # Ease only the brightest foil and plastic reflections.
    lut = [max(0, min(255, round(value - max(0, value - 215) * .06))) for value in range(256)]
    return image.point(lut * 3)


def main():
    ORIGINALS.mkdir(parents=True, exist_ok=True)
    OUTPUT.mkdir(parents=True, exist_ok=True)
    IMPORTED.mkdir(parents=True, exist_ok=True)
    for identifier, label, result, box, saturation, contrast, brightness in PHOTOS:
        original = ORIGINALS / f"{label}.png"
        if not original.exists():
            copy2(SOURCE / f"codex-clipboard-{identifier}.png", original)
        if not result:
            continue
        with Image.open(original) as image:
            crop = image.crop(box)
            crop = tone(crop, saturation, contrast, brightness)
            crop.save(OUTPUT / result, "JPEG", quality=90, optimize=True, subsampling=0)
            if result in {"bulk-packed-meals-serving.jpg", "hero-tiffin-serving.jpg"}:
                copy2(OUTPUT / result, IMPORTED / result)
            print(result, crop.size)

    # Keep the Sattu poster complete, including its own wording. JPEG avoids
    # shipping the 2.4 MB PNG; the untouched PNG remains archived here.
    with Image.open(ORIGINALS / "08-sattu-paratha-poster.png") as image:
        ImageOps.exif_transpose(image).convert("RGB").save(
            OUTPUT / "sattu-paratha-poster.jpg", "JPEG", quality=91, optimize=True, subsampling=0
        )
    copy2(OUTPUT / "sattu-paratha-poster.jpg", IMPORTED / "sattu-paratha-poster.jpg")


if __name__ == "__main__":
    main()
