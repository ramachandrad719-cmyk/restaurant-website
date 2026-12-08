# MATI – The Taste of Odisha

A complete, responsive traditional Odia cuisine restaurant showcase built with **HTML5**, **CSS3**, and **Vanilla JavaScript**—created as a fictional freelance web developer portfolio demonstration.

## Brand Identity & Palette
- **Warm Cream:** `#F8F3E9`
- **Soft White:** `#FFFDF8`
- **Terracotta:** `#A9573A`
- **Deep Earthy Brown:** `#38291F`
- **Leaf Green:** `#536B45`
- **Turmeric Gold:** `#D5A34A`
- **Typography:** `Playfair Display` (editorial headings) & `DM Sans` (body & UI)

## Project Structure

```text
restaurant-demo/
├── index.html
├── README.md
├── css/
│   └── style.css
├── js/
│   └── script.js
└── assets/
    └── images/
        ├── aam-panna.jpg
        ├── bela-pana.jpg
        ├── besara.jpg
        ├── chakuli-pitha.jpg
        ├── chhena-poda.jpg
        ├── dalma.jpg
        ├── gallery-ambience.jpg
        ├── gallery-preparation.jpg
        ├── ghanta-tarkari.jpg
        ├── hero-food.jpg
        ├── manda-pitha.jpg
        ├── odia-thali.jpg
        ├── pakhala.jpg
        ├── rasabali.jpg
        ├── santula.jpg
        └── story-dining.jpg
```

## Key Features
- **Sticky & Mobile Navigation:** Responsive header with custom Odia earthen-bowl SVG emblem, scroll spy, and keyboard-accessible mobile drawer (Tab focus trap, `inert` background, `Escape` support).
- **Menu & Live Category Filters:** 12 traditional Odia dishes across **Main Course**, **Traditional Meals**, **Sweets**, and **Beverages**, with illustrative demo prices in `₹` and accessible filter status announcements.
- **Signature Specialties & Cultural Experience:** Dedicated editorial showcase for Traditional Odia Thali, Pakhala Bhata, and Chhena Poda, alongside *Jhoti Chita*-inspired geometric motifs.
- **Interactive Gallery Lightbox:** Click or keyboard-navigate (`ArrowLeft`, `ArrowRight`, `Escape`) through local food, preparation, and clay craft photography.
- **Demo Reservation Form:** Client-side validation for all fields with honest demo-mode feedback (explicitly noting that no real reservation is submitted).
- **Contact & Future Map Container:** Bhubaneswar, Odisha demo details with clearly labeled placeholders and a Google Maps integration slot.

## Running Locally
Serve the `restaurant-demo` directory with any static local server:

```bash
python -m http.server 8010
```

Then open `http://localhost:8010` in your browser.

## Image Sources
All local food and cultural photographs in `assets/images/` were sourced from Wikimedia Commons under open/public licenses and stored locally for reliable offline/static loading.
