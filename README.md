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
- **Cinematic Welcome** — First-time children are greeted by the owl mascot in a short, skippable 3D storybook animation (respects `prefers-reduced-motion`); returning children get a big **Continue Learning** button that resumes their class, subject and last activity.
- **Adventure Paths** — Telugu, English and Maths each have a separate visual walkthrough path per class: **Learn → Practice → Play → Star Quiz → Star & Badge**, with completed/next/locked stepping stones and progress saved in `localStorage`.
- **Daily 5-Minute Mission** — One Telugu, one English and one Maths mini-task every day, with streaks, stickers and bonus stars.
- **Parent & Teacher Corner** — Syllabus coverage for Classes 1–5, on-device progress summary, printable worksheets (class/subject picker + print view), screen-time guidance and privacy notes. No accounts or tracking.
- **Real Teacher Voice** — Speech defaults to a warm, natural human teacher pace (English & Telugu) with breath pauses and question/exclamation intonation; maths symbols are spoken as words ("3 plus 4 equals 7"). Medhavyoma ranks the device's most natural voices first (Natural/Neural/Enhanced, e.g. Neerja/Prabhat/Shruti/Google తెలుగు) and Voice Studio shows which voice is speaking, with previews and a tip for downloading an enhanced voice. Ultimate realism depends on the voices installed on the child's device — no API keys, no paid TTS.
- **Practice Garden** — A class-aware 🌻 tab in every subject filling syllabus gaps: Telugu word play and Sumati/Vemana poems with meanings (Classes 4–5), English sight words/nouns-verbs/articles/conjunctions/idioms, and Maths counting, money (₹), fair sharing, clock, fractions and LCM — all with listen-aloud and gentle feedback.
- **Revision Basket & Bigger Quizzes** — Quiz banks doubled to 20 questions per subject with shuffled class-level rounds and listen buttons; missed questions are saved to a 🧺 Revision Basket for spaced practice until mastered.
- **Find a Lesson Search** — Search any topic in English or Telugu (try “fractions”, “poem”, “పద్యం”, “money”) and jump straight to the right class, lab, lesson or story.
- **Printable Certificate** — A 🎓 certificate with the child's name, subject path progress, stars and badges (from the Sticker Passport, Parent Corner, a completed path, or after a quiz), with read-aloud.
- **Offline PWA** — Installable via `manifest.webmanifest`; a service worker (`sw.js`) caches the app shell, lessons and artwork so Medhavyoma keeps working without connectivity. Large 48px+ touch targets and listen-aloud buttons throughout.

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
├── manifest.webmanifest        # Installable PWA manifest
├── sw.js                       # Offline service worker
├── css/
│   ├── journey.css             # Welcome, paths, daily mission, parent corner, print
│   ├── design-system.css       # Storybook palette, typography & animations
│   ├── layout.css              # Responsive header, hero, class bar & cards
│   └── labs.css                # Interactive labs, slate, modals & quiz UI
├── js/
│   ├── journey.js              # Welcome, adventure paths, daily mission, parent corner
│   ├── practice.js             # Practice Garden, Revision Basket, search, certificate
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
