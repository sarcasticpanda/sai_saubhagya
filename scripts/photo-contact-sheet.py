from pathlib import Path
from PIL import Image, ImageDraw

root = Path(__file__).resolve().parents[1]
names = [
    'hero-tiffin-serving.jpg', 'packed-tiffin-serving.jpg', 'regular-tiffin-serving.jpg',
    'paneer-thali-serving.jpg', 'full-spread-serving.jpg', 'bulk-packed-meals-serving.jpg',
    'catering-serving-example.jpg', 'social-gathering-serving.jpg', 'poori-serving.jpg',
    'sabudana-poori-serving.jpg', 'sattu-paratha-counter.jpg', 'sattu-paratha-serving.jpg',
    'paneer-paratha-serving.jpg', 'chana-paratha-serving.jpg', 'gobi-paratha-serving.jpg',
    'aloo-paratha-serving.jpg', 'pav-bhaji-serving.jpg', 'pav-bhaji-bulk-serving.jpg',
    'sai-tiffin-carriers.jpg', 'sai-tiffin-meal.jpg', 'satvik-thali.jpg',
    'catering-thali.jpg', 'sai-paratha-meal.jpg', 'sai-gobi-paratha.jpg',
    'chana-dal-paratha-serving.jpg', 'special-thali-240-serving.jpg',
    'laccha-paratha-serving.jpg',
    'laccha-paratha-combo-serving.jpg', 'aloo-paratha-raita-serving.jpg',
    'paneer-paratha-gravy-serving.jpg', 'bulk-thali-serving.jpg',
    'bulk-party-trays-serving.jpg', 'kadhi-rice-serving.jpg',
    'rajma-rice-sweet-serving.jpg', 'chole-rice-sweet-serving.jpg',
    'paneer-manchurian-fried-rice-serving.jpg',
    'poori-sabzi-serving.jpg', 'fried-dal-fara-serving.jpg',
    'veg-manchurian-rice-serving.jpg', 'boondi-raita-serving.jpg',
    'dal-tadka-serving.jpg', 'veg-chowmein-half-serving.jpg',
    'fried-rice-half-serving.jpg', 'veg-pulao-serving.jpg',
    'matar-pulao-serving.jpg', 'jeera-rice-serving.jpg',
    'matar-paneer-serving.jpg', 'shahi-paneer-serving.jpg',
    'fruit-curd-serving.jpg', 'paneer-butter-masala-serving.jpg',
    'aloo-paratha-curd-serving.jpg', 'party-thali-serving.jpg',
]
cell_w, photo_h, label_h, columns = 280, 225, 30, 4
rows = (len(names) + columns - 1) // columns
sheet = Image.new('RGB', (cell_w * columns, (photo_h + label_h) * rows), '#fffaf0')
draw = ImageDraw.Draw(sheet)
for index, name in enumerate(names):
    path = root / 'public' / 'images' / name
    image = Image.open(path).convert('RGB')
    image.thumbnail((cell_w - 12, photo_h - 12))
    x = (index % columns) * cell_w + (cell_w - image.width) // 2
    y = (index // columns) * (photo_h + label_h) + (photo_h - image.height) // 2
    sheet.paste(image, (x, y))
    draw.text(((index % columns) * cell_w + 6, (index // columns) * (photo_h + label_h) + photo_h + 3), name, fill='#21180f')
output = root / 'photo-library' / 'placement-contact-sheet.jpg'
sheet.save(output, quality=89)
print(output)
