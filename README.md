# Medhavyoma (మేధావ్యోమ)

> **Sky of Bright Minds** — An interactive, illustrated, animated visual learning platform for **Classes 1–5** covering **Telugu (తెలుగు)**, **English**, and **Maths (గణితం)**.

![Medhavyoma Storybook Sky World](assets/images/hero-sky-world.jpg)

[![GitHub Pages Ready](https://img.shields.io/badge/Deploy-GitHub%20Pages-059669?style=flat-square)](#deployment)
[![Classes](https://img.shields.io/badge/Classes-1%20to%205-D97706?style=flat-square)](docs/SYLLABUS.md)
[![Languages](https://img.shields.io/badge/Bilingual-Telugu%20%7C%20English-0284C7?style=flat-square)](#features)
[![Zero Build Step](https://img.shields.io/badge/Stack-HTML%20%7C%20CSS%20%7C%20ES6-1E293B?style=flat-square)](#architecture)

---

## Why Medhavyoma?

Young learners grasp concepts fastest when they can **see, hear, touch, and animate** ideas instead of memorizing plain text. Medhavyoma pairs custom warm watercolor storybook illustrations with hands-on interactive labs, Web Speech pronunciation, and joyful micro-animations — **100% free, zero build tools, no login required**.

## Features & Interactive Labs

| Subject | Custom Artwork | Interactive Animated Labs |
|---|---|---|
| **Telugu (తెలుగు)** | ![Telugu](assets/images/subject-telugu.jpg) | • **అచ్చులు & హల్లులు Flip Flashcards** with picture words & audio<br>• **Digital Chalk Slate (`పలక`)** for finger/mouse letter tracing<br>• **Gunintalu Magic Spinner** (`క + ా = కా` animated syllable merger)<br>• **Ottulu Conjunct Builder** (`అమ్మ, పిల్లి, గుర్రం, పువ్వు`) |
| **English** | ![English](assets/images/subject-english.jpg) | • **A–Z Illustrated Picture Cards** with Telugu meanings<br>• **Phonics Sound Blender** (bouncing letter tiles → full word)<br>• **Cat & Box Prepositions Stage** (animated `ON / IN / UNDER / BESIDE / BEHIND / ABOVE`)<br>• **Tenses Time Machine** & **Active ↔ Passive Voice Swapper** |
| **Maths (గణితం)** | ![Maths](assets/images/subject-maths.jpg) | • **Frog Number Line Hopper** (parabolic animated `+` / `−` jumps)<br>• **Place Value Blocks** (Hundreds flats, Tens rods & Ones cubes)<br>• **Multiplication Arrays** (live rows × cols dot grid)<br>• **Fraction Pizza, Decimal & % Lab**, **Area & Perimeter Rooftop Garden**, **Clock Reader** & **Angle Explorer** |

### Additional Highlights
- **Bilingual Switcher (`Both | EN | తె`)** — Instant toggle for English-medium, Telugu-medium, or side-by-side bilingual learning.
- **Illustrated Moral Stories** — *The Thirsty Crow (దాహార్తి కాకి)*, *The Clever Rabbit & The Lion (తెలివైన కుందేలు – సింహం)*, and *The Ant and the Dove (చీమ – పావురం)* with read-aloud audio.
- **Star Quizzes & Sticker Passport** — Class-aware bilingual quizzes with celebratory confetti and collectible badges saved privately in `localStorage`.
- **Full Curriculum Reference** — See [`docs/SYLLABUS.md`](docs/SYLLABUS.md) for the complete Class 1–5 matrix.

---

## Quick Start (Run Locally)

No `npm install` or build step needed!

```bash
git clone https://github.com/Medhavyoma/medhavyoma.github.io.git
cd medhavyoma.github.io
python3 -m http.server 8000
```

Then open `http://localhost:8000` in your browser. *(ES modules require serving over HTTP rather than `file://`.)*

## Deployment

This repository includes `.github/workflows/deploy-pages.yml` for one-click **GitHub Pages** hosting:
1. Go to **Settings → Pages** in your GitHub repository.
2. Under **Build and deployment**, select **GitHub Actions**.
3. Push to `main` — your live Medhavyoma site publishes automatically!

---

## Project Structure

```text
Medhavyoma/
├── index.html                  # Semantic entry point & bilingual fonts
├── css/
│   ├── design-system.css       # Storybook palette, typography & animations
│   ├── layout.css              # Responsive header, hero, class bar & cards
│   └── labs.css                # Interactive labs, slate, modals & quiz UI
├── js/
│   ├── app.js                  # View router, stories, quizzes & sticker book
│   ├── audio.js                # Web Audio chimes & te-IN/en-IN Web Speech
│   ├── state.js                # localStorage progress & badges
│   ├── confetti.js             # Celebratory canvas confetti
│   ├── data/                   # Class 1–5 Telugu, English & Maths curriculum
│   └── labs/                   # Interactive animated lab modules
├── assets/images/              # 10 custom storybook watercolor illustrations
├── docs/SYLLABUS.md            # Detailed Classes 1–5 syllabus map
└── .github/workflows/          # GitHub Pages auto-deploy workflow
```

## Contributing

Teachers, parents, illustrators, and developers are warmly welcome to contribute more poems (`సుమతి శతకం` / `వేమన`), stories, Telugu voice recordings, or Class 1–5 exercises via pull requests!

## License

MIT License — see [LICENSE](LICENSE).
