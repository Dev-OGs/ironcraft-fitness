# IronCraft Fitness — Demo Website

A modern, responsive, scroll-driven single-page demo website for a local strength & fitness gym (**IronCraft Fitness**, Indiranagar, Bengaluru), built to be quickly rebranded and showcased to clients.

## Features
- **Procedural 3D Barbell Hero (`hero-3d.js`)**: Non-blocking Three.js (`0.180.0`) WebGL hero with custom low-key dark studio reflection panels, procedural knurled steel grip, bevelled bumper plates, pointer tilt, and scroll-linked exit transition (graceful fallback to `assets/hero-gym.jpg` on mobile, reduced motion, or offline).
- **Pinned 4-Beat Facilities Story**: Brief desktop sticky showcase stepping through Floor Space, Certified Coaches, 365-Day Access, and Cleanliness with staggered lighting and progress rail.
- **Kinetic Outlined Watermarks**: Scroll-driven horizontal drift on background typography (`STRENGTH`, `DISCIPLINE`, `RESULTS`).
- **Membership Plans & WhatsApp Enquiries**: INR pricing table with elevated *Most Popular* card, cursor-reactive spotlight border glows, and plan-specific pre-filled `wa.me` links.
- **Trainer Portraits & Pre-Filled Booking Modal**: 4 portrait cards (swipeable scroll-snap carousel on mobile) wired to a free trial / intro session modal with validation and confirmation toast.
- **Interactive Before / After Split Sliders**: Pixel-aligned draggable `Day 1` ↔ `Month 4` / `Month 5` comparison sliders with touch and keyboard support.
- **FAQ Accordion, Dark-Toned Map & Floating WhatsApp Button**.

## Quick Rebranding for Clients
Open `app.js` and edit the single `SITE_CONFIG` object at the top of the file to update:
- Brand name, wordmark, and copyright year
- WhatsApp number, phone, email, Instagram, address, landmark, hours, and Google Maps URLs
- Hero copy, trust strip items, and facility highlights
- INR pricing tiers, features, and pre-filled WhatsApp messages
- Trainer profiles, reviews, transformation captions, and FAQs

To update colors or typography, edit the CSS variables inside `:root` at the top of `styles.css`.

## Local Preview
Because `hero-3d.js` uses ES modules, serve the folder over HTTP instead of opening `index.html` directly via `file://`:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

Or use **VS Code Live Server** / `npx serve .`.

## Hosting Options
- **GitHub Pages** (free on public repositories; Pro/Team required for Pages on private repos)
- **Cloudflare Pages** (connect this private repo for a free HTTPS demo URL)
- **Netlify** (connect this private repo or drag-and-drop the folder)
