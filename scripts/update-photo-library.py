"""Add newly supplied menu photos to the existing browseable photo library."""

from html import escape
from pathlib import Path
import re

from PIL import Image


ROOT = Path(__file__).resolve().parents[1]
LIBRARY = ROOT / "photo-library" / "index.html"
NEW_PHOTOS = [
    ("19-laccha-paratha-sabzi.png", "laccha-paratha-combo-serving.jpg"),
    ("20-aloo-paratha-raita.png", "aloo-paratha-raita-serving.jpg"),
    ("21-paneer-paratha-gravy.png", "paneer-paratha-gravy-serving.jpg"),
    ("22-bulk-thali.png", "bulk-thali-serving.jpg"),
    ("23-bulk-party-trays.png", "bulk-party-trays-serving.jpg"),
    ("24-kadhi-rice.png", "kadhi-rice-serving.jpg"),
    ("25-rajma-rice-sweet.png", "rajma-rice-sweet-serving.jpg"),
    ("26-chole-rice-sweet.png", "chole-rice-sweet-serving.jpg"),
    ("27-paneer-manchurian-fried-rice.png", "paneer-manchurian-fried-rice-serving.jpg"),
    ("28-poori-sabzi.png", "poori-sabzi-serving.jpg"),
    ("29-fried-dal-fara.png", "fried-dal-fara-serving.jpg"),
    ("30-veg-manchurian-rice.png", "veg-manchurian-rice-serving.jpg"),
    ("31-boondi-raita.png", "boondi-raita-serving.jpg"),
    ("32-dal-tadka.png", "dal-tadka-serving.jpg"),
    ("33-veg-chowmein-half.png", "veg-chowmein-half-serving.jpg"),
    ("34-fried-rice-half.png", "fried-rice-half-serving.jpg"),
    ("35-veg-pulao.png", "veg-pulao-serving.jpg"),
    ("36-matar-pulao.png", "matar-pulao-serving.jpg"),
    ("37-jeera-rice.png", "jeera-rice-serving.jpg"),
    ("38-matar-paneer.png", "matar-paneer-serving.jpg"),
    ("39-shahi-paneer.png", "shahi-paneer-serving.jpg"),
    ("40-fruit-curd.png", "fruit-curd-serving.jpg"),
    ("41-shahi-paneer-confirmation.png", None),
    ("42-paneer-butter-masala.png", "paneer-butter-masala-serving.jpg"),
    ("43-chole-rice-sweet-corrected.png", None),
    ("44-aloo-paratha-curd.png", "aloo-paratha-curd-serving.jpg"),
    ("45-party-thali.png", "party-thali-serving.jpg"),
]


def card(filename, folder, status):
    path = ROOT / folder / filename
    with Image.open(path) as image:
        dimensions = f"{image.width} × {image.height}"
    size = path.stat().st_size
    size_label = f"{size / 1024 / 1024:.1f} MB" if size > 1024 * 1024 else f"{size // 1024} KB"
    title = filename.rsplit(".", 1)[0].replace("-", " ").title()
    local = f"../{folder.as_posix()}/{filename}"
    dev = f"/{folder.as_posix().removeprefix('public/')}/{filename}"
    search = f"{title} {filename} {status}".lower()
    return f'''<article class="photo" data-search="{escape(search)}">
      <a class="photo-preview" href="{escape(local)}" data-dev-href="{escape(dev)}" target="_blank" rel="noopener" aria-label="Open {escape(filename)} full size">
        <img data-local-src="{escape(local)}" data-dev-src="{escape(dev)}" alt="{escape(title)}" loading="lazy" decoding="async">
      </a>
      <div class="photo-info"><span class="status">{escape(status)}</span><h3>{escape(title)}</h3>
        <code>{escape(filename)}</code><p>{dimensions} · {size_label}</p>
        <a class="open-link" href="{escape(local)}" data-dev-href="{escape(dev)}" target="_blank" rel="noopener">Open full image ↗</a>
      </div>
    </article>'''


def main():
    page = LIBRARY.read_text(encoding="utf-8")
    sections = [
        ("Website photos", "Your supplied originals", [(web, Path("public/images"), "On site") for _, web in NEW_PHOTOS if web]),
        ("Your supplied originals", "Business listing originals", [(original, Path("resources/user-supplied/menu-dec-2026"), "Supplied original") for original, _ in NEW_PHOTOS]),
    ]
    for current, next_section, files in sections:
        start = page.index(f'<section class="group" aria-label="{current}">') if current != "Website photos" else page.index('<main><section class="group" aria-label="Website photos">')
        end = page.index(f'<section class="group" aria-label="{next_section}">', start)
        block = page[start:end]
        missing = [card(name, folder, status) for name, folder, status in files if f'<code>{name}</code>' not in block]
        if missing:
            closing = '</article></div>\n    </section>'
            if closing not in block:
                raise ValueError(f"Cannot find the end of {current}")
            block = block.replace(closing, '</article>\n' + '\n'.join(missing) + '</div>\n    </section>', 1)
        count = len(re.findall(r'<article class="photo"', block))
        block = re.sub(rf'(<h2>{re.escape(current)} <span>)\d+', rf'\g<1>{count}', block, count=1)
        page = page[:start] + block + page[end:]
    total = len(re.findall(r'<article class="photo"', page))
    page = re.sub(r'\d+ image files in one view', f'{total} image files in one view', page, count=1)
    LIBRARY.write_text(page, encoding="utf-8")
    print(f"Photo library: {total} image files")


if __name__ == "__main__":
    main()
