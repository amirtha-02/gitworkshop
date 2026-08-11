# 🚀 NeoVerse UI Lab
> **A Static Interactive UI/UX Design Showcase for GitHub Learning Workshops**

[![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-Live%20Deployment-00f0ff?style=flat-square&logo=github)](https://pages.github.com)
[![License: MIT](https://img.shields.io/badge/License-MIT-purple.style=flat-square)](LICENSE)
[![Zero Backend](https://img.shields.io/badge/Backend-None%20(Pure%20Static)-green?style=flat-square)](index.html)
[![18 UI Themes](https://img.shields.io/badge/UI%20Themes-18%20Interactive%20Styles-ff007f?style=flat-square)](#-18-interactive-ui-design-themes)

---

## 📌 Overview

**NeoVerse UI Lab** is a fully static, visually stunning, interactive website engineered specifically as a hands-on learning project for Git & GitHub workshops (IEEE events, hackathons, university seminars, web dev bootcamps).

Unlike complex React/Angular applications that require heavy Node.js dependencies, build pipelines, or API keys, NeoVerse UI Lab runs **100% locally in any web browser** out of the box using pure HTML5, CSS3, Vanilla JavaScript, and lightweight CDN libraries (Three.js, GSAP, AOS, FontAwesome).

---

## 🎯 Workshop Learning Objectives

Participants will practice essential version control & cloud developer workflows:

1. **Basic Upload & Version Control**: Staging, committing, pushing, viewing history, and recovering deleted files.
2. **GitHub Codespaces**: Launching an instant cloud development container directly in the browser.
3. **Importance of `.gitignore`**: Testing secret & temporary log file exclusions (`.env`, `temp/sample.log`).
4. **GitHub Pages Static Hosting**: Publishing a live HTTPS website with one-click deployment.
5. **GitHub Copilot Demo Task**: Extending the project by asking Copilot to generate a brand-new 19th UI theme!

---

## ⭐ 18 Interactive UI Design Themes

NeoVerse UI Lab features a dynamic **UI Design Explorer** side navigation allowing instant, real-time theme switching without reloading the page:

| # | Theme Style | Key Aesthetic Feature | Real-World Example |
|---|---|---|---|
| 1 | **Glassmorphism** | Translucent frosted glass & backdrop blur | Apple iOS / macOS Big Sur |
| 2 | **Neumorphism (Soft UI)** | Monochromatic soft extruded dual shadows | Smart Home IoT Widgets |
| 3 | **Claymorphism** | Inflated 3D rounded clay shapes | Web3 Gamified Apps |
| 4 | **Liquid Glass** | Organic fluid contours & iridescent refractions | Fashion Brand Portfolios |
| 5 | **Cyberpunk** | High-contrast neon cyan/magenta with angular cuts | Cyberpunk 2077 / Esports |
| 6 | **Material Design 3** | Dynamic wallpaper colors & pill shapes | Android 12+ / Google Apps |
| 7 | **Neo-Brutalism** | Hard 3px black outlines & zero-blur drop shadows | Figma / Gumroad |
| 8 | **Bento UI** | Compartmentalized grid card arrangement | Apple Product Feature Pages |
| 9 | **Aurora UI** | Shifting Gaussian blurred Northern Lights gradients | Vercel / AI Launch Pages |
| 10 | **Holographic UI** | Iridescent metallic foil shimmer refractions | Digital VIP Passes / NFTs |
| 11 | **Dark Neon** | Pitch-black obsidian contrast with electric cyan glow | Vite / Dark Mode Apps |
| 12 | **Retro Futurism** | 80s synthwave grids & neon magenta sunset | Arcade Portals |
| 13 | **Terminal UI** | Monospaced emerald font on CLI dark background | GitHub CLI Docs / Warp |
| 14 | **Apple Style** | San Francisco typography & spring physics | Apple.com / Stripe |
| 15 | **Windows Fluent** | Acrylic materials & reveal highlight border effects | Windows 11 / Teams |
| 16 | **Pixel UI** | 8-bit retro arcade pixel borders & chiptune vibe | Retro Games |
| 17 | **Minimalism** | Generous whitespace & Swiss grid typography | Medium.com / Blogs |
| 18 | **Maximalism** | Expressive color collisions & overlapping patterns | Festival Landing Pages |

---

## 🛠️ Technology Stack

- **Core**: HTML5, CSS3, Vanilla JavaScript (ES6+)
- **3D Graphics & Animations**: [Three.js](https://threejs.org/) WebGL with OrbitControls, [GSAP](https://gsap.com/), [AOS (Animate On Scroll)](https://michalsnik.github.io/aos/)
- **Typography & Icons**: Google Fonts (`Outfit`, `Space Grotesk`, `Fira Code`, `Press Start 2P`), Font Awesome v6

---

## 📁 Repository Directory Structure

```
NeoVerse-UI-Lab/
│
├── index.html                 # Main website entry point (Open in any browser!)
├── README.md                  # Comprehensive workshop documentation
├── LICENSE                    # Open source MIT License
├── .gitignore                 # Excludes temp logs, .env secrets, and OS junk
│
├── css/
│   ├── style.css              # Core design tokens, layout grid & navbar
│   ├── themes.css             # 18 Design theme CSS rules & variable overrides
│   ├── animations.css         # Keyframe effects, particle canvas, cursor glow
│   └── responsive.css         # Mobile, tablet, & widescreen breakpoints
│
├── js/
│   ├── app.js                 # Main application initializer
│   ├── themes.js              # Theme switcher engine & deep design metadata dataset
│   ├── particles.js           # Interactive cosmic particle canvas
│   ├── threeScene.js          # Three.js 3D WebGL mesh showcase & controls
│   ├── ui.js                  # Component playground & drawer menu logic
│   └── animations.js          # Scroll animations & tilt effects
│
├── assets/
│   ├── icons/                 # SVG icon assets
│   ├── fonts/                 # Custom font files
│   ├── images/                # Sample media assets
│   └── illustrations/         # Decorative graphics
│
├── docs/
│   ├── ui-design-guide.md     # In-depth guide on all 18 UI design philosophies
│   ├── workshop.md            # Hands-on Git & GitHub step-by-step exercise guide
│   └── changelog.md           # Project version history
│
├── temp/                      # Practice folder for .gitignore & Git restore tasks
│   ├── delete_me.txt          # Sample file for file deletion & recovery practice
│   └── sample.log             # Ignored log file demo
│
└── uploads/                   # Practice folder for attendee uploads
```

---

## ⚡ Quick Start (No Setup Required!)

### Run Locally:
Simply double-click `index.html` or open it in any browser!

Or launch an instant local server:
```bash
# Option 1: Python
python -m http.server 8000

# Option 2: Live Server in VS Code
# Right click index.html -> Open with Live Server
```

---

## 🎓 Hands-On Workshop Guide

Follow our complete step-by-step tutorial in [`docs/workshop.md`](docs/workshop.md):

1. **Upload to GitHub**:
   ```bash
   git init
   git add .
   git commit -m "feat: initial commit for NeoVerse UI Lab"
   git remote add origin https://github.com/YOUR_USERNAME/neoverse-ui-lab.git
   git push -u origin main
   ```
2. **Open in GitHub Codespaces**: Click **Code** &rarr; **Codespaces** &rarr; **Create codespace on main**.
3. **Practice File Deletion & Recovery**:
   ```bash
   rm temp/delete_me.txt
   git status              # Observe deleted status
   git restore temp/delete_me.txt  # File is recovered!
   ```
4. **Deploy to GitHub Pages**: Repo **Settings** &rarr; **Pages** &rarr; Select `main` branch & `/ (root)` &rarr; **Save**.

---

## 🤖 GitHub Copilot Demo Challenge

Open `js/themes.js` in Codespaces with Copilot enabled and prompt:

> *"Copilot, add a new theme object to `themeData` named 'Solarized Cyber' with primary color `#b58900` and dark background `#002b36`."*

Commit and push your Copilot theme to see your live site update automatically on GitHub Pages!

---

## 📜 License

Distributed under the MIT License. See [`LICENSE`](LICENSE) for more information.
