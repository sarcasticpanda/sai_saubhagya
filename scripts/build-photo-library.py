"""Build a local, standalone HTML index of the site's selectable images.

The gallery links to files already in this project. It does not duplicate
original uploads or add the reference gallery to the customer-facing build.
"""

from html import escape
from pathlib import Path
from urllib.parse import quote

from PIL import Image


ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "photo-library" / "index.html"
PHOTO_EXTENSIONS = {".jpg", ".jpeg", ".png", ".webp", ".avif"}
STOCK = {
    "hero-vegetarian-thali.jpg", "daily-thali.jpg", "catering-thali.jpg",
    "satvik-thali.jpg", "laccha-paratha.jpg", "poha.jpg", "veg-biryani.jpg",
}
OLDER_COPIES = {
    "menu-lavish.jpg", "menu-gathering.jpg", "menu-morning.jpg",
    "menu-paratha.jpg", "sai-paratha-meal-focus.jpg",
}


def images(folder):
    return sorted(
        (file for file in (ROOT / folder).iterdir()
         if file.is_file() and file.suffix.lower() in PHOTO_EXTENSIONS),
        key=lambda file: file.name.lower(),
    )


def card(file, kind, used_names):
    relative = file.relative_to(ROOT).as_posix()
    local_url = "../" + quote(relative, safe="/")
    dev_url = "/" + quote(
        relative.removeprefix("public/") if relative.startswith("public/") else relative,
        safe="/",
    )
    with Image.open(file) as image:
        width, height = image.size
    size = f"{file.stat().st_size / 1024 / 1024:.1f} MB" if file.stat().st_size >= 1024**2 else f"{file.stat().st_size / 1024:.0f} KB"
    label = file.stem.replace("-", " ").title()
    status = "On site" if kind == "web" and file.name in used_names else "Available"
    if kind == "web" and file.name in STOCK:
        status = "Stock photo"
    if kind == "web" and file.name in OLDER_COPIES:
        status = "Older copy"
    if kind == "original":
        status = "Supplied original"
    if kind == "listing":
        status = "Listing original"
    if kind == "candidate":
        status = "Alternate crop"
    if kind == "motion":
        status = "Animation artwork"
    search = escape(f"{label} {file.name} {status}".lower(), quote=True)
    return f'''<article class="photo" data-search="{search}">
      <a class="photo-preview" href="{local_url}" data-dev-href="{dev_url}" target="_blank" rel="noopener" aria-label="Open {escape(file.name, quote=True)} full size">
        <img data-local-src="{local_url}" data-dev-src="{dev_url}" alt="{escape(label, quote=True)}" loading="lazy" decoding="async">
      </a>
      <div class="photo-info"><span class="status">{status}</span><h3>{escape(label)}</h3>
        <code>{escape(file.name)}</code><p>{width} × {height} · {size}</p>
        <a class="open-link" href="{local_url}" data-dev-href="{dev_url}" target="_blank" rel="noopener">Open full image ↗</a>
      </div>
    </article>'''


def section(title, note, files, kind, used_names):
    cards = "\n".join(card(file, kind, used_names) for file in files)
    return f'''<section class="group" aria-label="{escape(title, quote=True)}">
      <div class="group-heading"><h2>{escape(title)} <span>{len(files)}</span></h2><p>{escape(note)}</p></div>
      <div class="photo-grid">{cards}</div>
    </section>'''


def main():
    source = "\n".join(
        path.read_text(encoding="utf-8", errors="ignore")
        for path in [ROOT / "index.html", *(ROOT / "src").rglob("*.jsx"), *(ROOT / "src").rglob("*.js"), *(ROOT / "src").rglob("*.css")]
    )
    used_names = {file.name for file in images("public/images") if file.name in source}
    groups = [
        ("Website photos", "Optimised files available to the website. Some are alternate crops or stock examples.", images("public/images"), "web"),
        ("Your supplied originals", "Full files saved from this chat. Click to inspect or copy the original image.", images("resources/user-supplied/menu-dec-2026") + images("resources/user-supplied"), "original"),
        ("Business listing originals", "Original files retained from the Sai Saubhagya listing and reference collection.", images("resources/listing-references"), "listing"),
        ("Alternate tray crops", "Earlier comparison crops. These are options, not four different meals.", images("public/images/candidates"), "candidate"),
        ("Handoff artwork", "Still assets for the scroll animation; these are separate from food photography.", [file for file in images("public/images") if file.suffix == ".webp"], "motion"),
    ]
    # The webp handoff artwork is in the public/images root, so remove it from
    # the first group rather than counting or showing it twice.
    groups[0] = (*groups[0][:2], [file for file in groups[0][2] if file.suffix != ".webp"], "web")
    count = sum(len(files) for _, _, files, _ in groups)
    sections = "\n".join(section(title, note, files, kind, used_names) for title, note, files, kind in groups)
    html = f'''<!doctype html>
<html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Sai Saubhagya photo library</title>
<style>
  :root {{ font-family: Arial, Helvetica, sans-serif; color: #272017; background: #fbf7ef; }}
  * {{ box-sizing: border-box; }} body {{ margin: 0; }}
  header {{ max-width: 1500px; margin: auto; padding: 2.5rem clamp(1rem, 3vw, 3rem) 1.5rem; }}
  h1 {{ margin: 0; font-family: Georgia, serif; font-weight: 400; font-size: clamp(2.4rem, 5vw, 5rem); line-height: 1; }}
  header p {{ max-width: 65ch; color: #5d5247; line-height: 1.55; }}
  .summary {{ margin-top: 1rem; color: #9a420e; font-weight: 700; }}
  .toolbar {{ position: sticky; top: 0; z-index: 2; padding: .8rem clamp(1rem, 3vw, 3rem); background: #fbf7efed; border-block: 1px solid #dfd2c0; backdrop-filter: blur(12px); }}
  .toolbar-inner {{ max-width: 1400px; margin: auto; display: flex; align-items: center; gap: 1rem; }}
  .toolbar label {{ white-space: nowrap; font-size: .85rem; font-weight: 700; }}
  .toolbar input {{ width: min(100%, 34rem); padding: .75rem 1rem; border: 1px solid #b9a892; border-radius: .5rem; background: white; color: #272017; font: inherit; }}
  main {{ max-width: 1500px; margin: auto; padding: 0 clamp(1rem, 3vw, 3rem) 5rem; }}
  .group {{ margin-top: 3rem; scroll-margin-top: 6rem; }}
  .group-heading {{ display: flex; align-items: baseline; justify-content: space-between; gap: 1rem; border-bottom: 1px solid #cbb9a1; margin-bottom: 1.2rem; }}
  .group-heading h2 {{ font-family: Georgia, serif; font-weight: 400; font-size: clamp(1.8rem, 3vw, 3rem); margin: 0 0 .65rem; }}
  .group-heading h2 span {{ font: 700 .8rem Arial, sans-serif; color: #9a420e; vertical-align: middle; }}
  .group-heading p {{ max-width: 48ch; color: #64594d; font-size: .85rem; line-height: 1.4; }}
  .photo-grid {{ display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 220px), 1fr)); gap: 1.2rem; }}
  .photo {{ min-width: 0; background: #fffdf8; border: 1px solid #dfd2c0; border-radius: .7rem; overflow: hidden; }}
  .photo[hidden], .group[hidden] {{ display: none; }}
  .photo-preview {{ display: block; aspect-ratio: 1.15; background: #e8ddcb; overflow: hidden; }}
  .photo-preview img {{ display: block; width: 100%; height: 100%; object-fit: contain; transition: transform .2s ease; }}
  .photo-preview:hover img {{ transform: scale(1.04); }}
  .photo-info {{ padding: .9rem; }} .status {{ color: #9a420e; font-size: .7rem; font-weight: 700; text-transform: uppercase; letter-spacing: .06em; }}
  h3 {{ margin: .45rem 0 .35rem; font-size: 1rem; line-height: 1.25; }}
  code {{ display: block; overflow-wrap: anywhere; color: #4e4439; font-size: .75rem; }}
  .photo-info p {{ color: #706659; font-size: .75rem; }}
  .open-link {{ color: #a44411; font-size: .8rem; font-weight: 700; }}
  a:focus-visible, input:focus-visible {{ outline: 3px solid #a44411; outline-offset: 2px; }}
  #empty {{ display: none; padding: 2rem 0; }}
  @media(max-width: 640px) {{ .group-heading {{ display: block; }} .toolbar-inner {{ display: block; }} .toolbar input {{ margin-top: .5rem; }} }}
</style></head><body>
<header><h1>Sai Saubhagya photo library</h1><p class="summary">{count} image files in one view</p>
<p>Click a picture to open the full file, then copy the image or its filename into chat. The same dish may appear more than once as an original, a crop, or an older copy. The 70-frame handoff sequence and feedback screenshots are not food choices and are not listed individually.</p></header>
<div class="toolbar"><div class="toolbar-inner"><label for="search">Find a photo</label><input id="search" type="search" placeholder="Try paneer, tiffin, paratha, bulk…" autocomplete="off"></div></div>
<main>{sections}<p id="empty">No photos match that search.</p></main>
<script>
  const onLocalFile = location.protocol === 'file:';
  for (const image of document.querySelectorAll('img[data-local-src]')) image.src = onLocalFile ? image.dataset.localSrc : image.dataset.devSrc;
  for (const link of document.querySelectorAll('a[data-dev-href]')) if (!onLocalFile) link.href = link.dataset.devHref;
  const search = document.querySelector('#search');
  search.addEventListener('input', () => {{
    const query = search.value.trim().toLowerCase();
    let visible = 0;
    for (const group of document.querySelectorAll('.group')) {{
      let inGroup = 0;
      for (const photo of group.querySelectorAll('.photo')) {{
        photo.hidden = !photo.dataset.search.includes(query);
        if (!photo.hidden) {{ visible++; inGroup++; }}
      }}
      group.hidden = inGroup === 0;
    }}
    document.querySelector('#empty').style.display = visible ? 'none' : 'block';
  }});
</script></body></html>'''
    OUTPUT.parent.mkdir(exist_ok=True)
    OUTPUT.write_text(html, encoding="utf-8")
    print(f"Created {OUTPUT} with {count} images")
    for title, _, files, _ in groups:
        print(f"  {title}: {len(files)}")


if __name__ == "__main__":
    main()
