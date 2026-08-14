# Oriental Exports — Website

Official website for **Oriental Exports**, a stone and tile processing facility located in Budawada, Chimakurthy, Prakasam District, Andhra Pradesh, India.

## About the Site

A premium industrial website built to showcase the company's machinery, processing capabilities, and product range. Designed for B2B customers looking for stone and tile processing services.

**Live sections:**
- Hero (video background with static image fallback)
- About the facility
- Infrastructure & Machinery (8 machines)
- How We Work — 8-step process timeline
- Products & Materials gallery with category filters
- Factory Gallery with lightbox viewer
- Why Choose Us
- Contact with enquiry form

## Tech Stack

Plain HTML + CSS + Vanilla JavaScript — no frameworks, no build tools, no dependencies.

| File | Purpose |
|---|---|
| `index.html` | Full page markup |
| `css/main.css` | Design system, layout, all components |
| `css/animations.css` | Scroll animations, reduced-motion support |
| `js/data.js` | Content data — machines, products, gallery images |
| `js/gallery.js` | Gallery renderer, category filters, lightbox |
| `js/main.js` | Navbar, mobile menu, scroll animations, contact form |

## Running Locally

No build step required. Just serve the folder over HTTP:

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080` in a browser.

> Opening `index.html` directly as a `file://` URL will not work — ES Modules require an HTTP server.

## Adding Content

All content is managed through `js/data.js`. Adding a new machine, product, or gallery image means adding one object to the relevant array — no HTML changes needed.

**Add a machine:**
```js
// js/data.js → machines[]
{
  id: 'machine-id',
  name: 'Machine Name',
  tagline: 'Short description',
  description: 'Full description of what the machine does.',
  image: 'images/machines/your-image.jpg',
  category: 'Cutting', // or Polishing / Processing / Infrastructure
}
```

**Add a product:**
```js
// js/data.js → products[]
{
  name: 'Product Name',
  category: 'Granite', // or Marble / Slabs
  finish: 'Polished',  // or Honed / etc.
  description: 'Brief description.',
  image: 'images/products/your-image.jpg',
}
```

**Add a gallery image:**
```js
// js/data.js → galleryImages[]
{
  src: 'images/gallery/img-XX.jpg',
  caption: 'Description of the image',
  category: 'Factory', // or Aerial / Machinery / Processing
}
```

## Hero Video

The hero background video (`videos/hero.mp4`) is **not included in this repository** due to its size (1.4 GB). Place the video file at `videos/hero.mp4` relative to `index.html` for it to play. On mobile or if the video is missing, the site automatically falls back to a static aerial image.

## Contact

- **Phone:** +91 94411 42192
- **Email:** exportsoriental87@gmail.com
- **Address:** Sy: No: 161/2A, 163/5, Budawada(v), Chimakurthy(m), Prakasam(Dt), AP
- **GST:** 37AABFO5176E2Z8
