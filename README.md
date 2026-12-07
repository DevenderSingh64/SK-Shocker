# SK Shocker — Padampur Website

A fast, mobile-first, responsive single-page website for **SK Shocker** (*"Smooth Ride, Strong Shocker"*), a two-wheeler bike shocker and meter repair shop on Main Road, Padampur, near Dahlia Motors.

## Project Structure

```text
sk-shocker/
├── index.html          # Semantic HTML, SEO meta tags, Open Graph & LocalBusiness JSON-LD
├── style.css           # Dark charcoal (#111) + orange/yellow (#FF6A00 / #FFC107) theme
├── script.js           # Central SITE_CONFIG, EN/HI dictionary, Price Estimator, Lightbox, Form
├── README.md           # This guide
└── assets/
    ├── favicon.svg     # Site icon
    ├── hero-shocker.svg
    └── gallery-1.svg ... gallery-6.svg  # Labeled placeholder slots for real shop photos
```

---

## 1. How to Edit Phone Number, Prices, Timings & Address

Open `script.js` and edit the `SITE_CONFIG` object at the very top of the file:

```js
const SITE_CONFIG = {
  name: "SK Shocker",
  tagline: "Smooth Ride, Strong Shocker",
  phone: "9876543210",          // Replace XXXXXXXXXX with your 10-digit phone number
  whatsapp: "919876543210",     // Country code (91) + 10-digit number (no '+' or spaces)
  email: "sunilkumarsoni@gmail.com",
  address: "Main Road, Padampur, near Dahlia Motors",
  mapQuery: "Main Road, Padampur near Dahlia Motors",
  warrantyMonths: 2,
  openHour: 9,                  // 9 = 9:00 AM (24-hour format)
  closeHour: 20,                // 20 = 8:00 PM (24-hour format)
  hoursDisplay: "9:00 AM – 8:00 PM (Daily)",
  prices: {
    front: 499,
    back: 499,
    change: 1999,
    meter: 250,
  },
};
```

Saving `script.js` automatically updates:
- All `Call Now` and floating call buttons (`tel:`)
- All `WhatsApp Us` and floating WhatsApp buttons (`https://wa.me/...`)
- All prices in the Services cards, Pricing table, and Price Estimator
- The live **Open Now / Closed Now** badge based on `openHour` and `closeHour`

*(Tip: Also update `"telephone": "XXXXXXXXXX"` inside the `<script type="application/ld+json">` block in `index.html` for Google SEO.)*

---

## 2. How to Replace Gallery Photos

1. Take 6 clear landscape photos of your shop, shocker repairs, and meter work (recommended size: ~`800×560` px, `.jpg` or `.webp`).
2. Put them in the `assets/` folder (for example: `assets/shop-1.jpg`, `assets/shop-2.jpg`, etc.).
3. Open `index.html`, find the `<section id="gallery">` block, and update each slot's `data-gallery-src` and `<img src="...">` + `alt`:

```html
<button type="button" class="gallery-item reveal"
  data-gallery-src="assets/shop-1.jpg"
  data-gallery-caption="Front Shocker Service">
  <img src="assets/shop-1.jpg" alt="Mechanic servicing front bike shocker at SK Shocker" width="600" height="420" loading="lazy">
  <span class="gallery-caption" data-i18n="gal_1">Front Shocker Repair</span>
</button>
```

---

## 3. How to Edit Reviews & FAQ Answers

- **Customer Reviews**: In `index.html`, search for `id="reviews"` and replace the 3 sample review texts, customer names, and bike models.
- **FAQ Answers**: Update the English text in `index.html` (search for `id="faq"`) and, if you use the Hindi toggle, update the matching `faq_1_a` .. `faq_4_a` entries inside `TRANSLATIONS.hi` in `script.js`.

---

## 4. How to Open Locally

Double-click `index.html` to open it in any browser, or run a quick local server from inside the `sk-shocker` folder:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

---

## 5. How to Deploy for Free (Netlify or Vercel)

### Option A: Netlify Drop (Fastest — No Git needed)
1. Go to [app.netlify.com/drop](https://app.netlify.com/drop) and sign in (free).
2. Drag and drop the entire **`sk-shocker`** folder onto the page.
3. Your site will be live in seconds with free HTTPS!

### Option B: Vercel CLI
1. Install Vercel CLI (`npm i -g vercel`) or push the `sk-shocker` folder to GitHub and import it at [vercel.com/new](https://vercel.com/new).
2. Or run inside the `sk-shocker` folder:
   ```bash
   npx vercel --prod
   ```
