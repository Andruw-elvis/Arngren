# Arngren – redesigned website

Open **index.html** in any browser (double-click). No build step or server needed.

## Pages
| File | Page |
|---|---|
| `index.html` | Home: hero, highlights, electric cars, bikes & scooters, ATV & outdoor, gadgets & robots |
| `product.html?p=<id>` | Product details (one page template, 46 products) |
| `pay.html` | How to pay: bank/Vipps, 3 steps, calculator, warranty and returns |

## Files
- `style.css` – all styling (responsive for phone, tablet, laptop)
- `data.js` – products, key facts, and all English/Norwegian text (edit prices and text here)
- `common.js` – shared header, footer, language switch (EN/NO), product card
- `main.js`, `product.js`, `pay.js` – page scripts
- `download_images.py` – optional: copies all product images into `images/`

## Keep images inside the project (optional)
Run once with internet access:  `python3 download_images.py`
Images are then read from `./images/` instead of arngren.net.

## Before going live
- Replace the four `#` social links in `common.js` (footer).
- Upload the whole folder to any static host (Netlify, GitHub Pages, cPanel).
