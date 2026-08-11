/* ==========================================================================
   NeoVerse UI Lab - Themes & Design Philosophy Engine
   ========================================================================== */

const themeData = {
  glassmorphism: {
    id: "glassmorphism",
    name: "Glassmorphism",
    emoji: "🔮",
    year: "2013 – Present",
    accentRgb: "0, 240, 255",
    glowColor: "rgba(0, 240, 255, 0.22)",
    origin: "Popularized by iOS 7 (2013), then dramatically refined by macOS Big Sur (2020) and Windows 11's Acrylic material system.",
    history: "The concept emerged as designers sought depth in flat UI without reverting to full skeuomorphism. Apple's Jonathan Ive introduced frosted glass in iOS 7 to create layered visual hierarchy. It exploded in popularity during the 2020-21 design renaissance alongside dark mode trends and vibrant gradient backgrounds.",
    description: "A multi-layered visual aesthetic where translucent frosted glass panels float above vibrant, colorful backgrounds. The blur reveals context beneath each card, creating an intuitive sense of spatial depth.",
    characteristics: [
      "Semi-transparent backgrounds (rgba with low alpha)",
      "backdrop-filter: blur(20px) saturate(180%)",
      "Subtle 1px white/transparent border outlines",
      "Layered depth with z-axis visual hierarchy",
      "Vibrant, colorful gradients visible beneath"
    ],
    advantages: "Creates powerful visual depth and hierarchy without heavy shadows. Works beautifully with vivid background visuals. Feels modern, premium and futuristic.",
    limitations: "backdrop-filter can be GPU-intensive, causing lag on low-end devices. Requires sufficient background contrast to maintain text readability (WCAG compliance risk). Not supported in older browsers without prefixes.",
    bestUsedFor: "macOS-style dashboards, iOS-inspired mobile apps, premium SaaS landing pages, media players, floating overlay modals.",
    cssTechniques: `background: rgba(255, 255, 255, 0.08);
backdrop-filter: blur(20px) saturate(180%);
border: 1px solid rgba(255, 255, 255, 0.14);
border-radius: 16px;
box-shadow: 0 8px 32px rgba(0, 0, 0, 0.4);`,
    examples: "Apple iOS Control Center, macOS Big Sur Sidebar, Windows 11 Acrylic, Discord Blur, Linear.app"
  },
  neumorphism: {
    id: "neumorphism",
    name: "Neumorphism (Soft UI)",
    emoji: "🧲",
    year: "Late 2019 – Present",
    accentRgb: "66, 153, 225",
    glowColor: "rgba(66, 153, 225, 0.22)",
    origin: "Coined in 2019 by designer Michal Malewicz following a Dribbble concept by Alexander Plyuto that went viral overnight.",
    history: "The term is a portmanteau of 'New Skeuomorphism'. It emerged as a reaction to the flatness of Material Design—designers wanted tactile digital surfaces again, but without photorealistic textures. The style uses CSS box-shadow mathematics to simulate physical light sources casting soft shadows on extruded surfaces.",
    description: "Elements appear physically extruded from or pressed into the background surface, using a monochromatic dual-shadow system. The design mimics how real objects interact with a single ambient light source.",
    characteristics: [
      "Monochromatic background matching surfaces",
      "Dual box-shadows: light top-left, dark bottom-right",
      "Low saturation and contrast",
      "Tactile raised/recessed surface illusion",
      "No borders needed — pure shadow depth"
    ],
    advantages: "Creates a uniquely satisfying, tactile experience. Feels soft and premium. Works best for control interfaces like sliders and toggles.",
    limitations: "Very poor contrast ratios — fails WCAG accessibility standards. Difficult to indicate active/disabled states clearly. Falls apart on dark backgrounds or vibrant colors.",
    bestUsedFor: "Smart home control panels, music player widgets, IoT dashboards, minimalist calculator apps, fitness tracker UIs.",
    cssTechniques: `background: #e0e5ec;
box-shadow: 9px 9px 18px #b8bdc5,
            -9px -9px 18px #ffffff;
border-radius: 20px;
border: none;`,
    examples: "Dribbble Soft UI concepts, Smart Home apps, iOS-inspired control widgets, Minimalist utility apps"
  },
  claymorphism: {
    id: "claymorphism",
    name: "Claymorphism",
    emoji: "🍬",
    year: "2021 – Present",
    accentRgb: "91, 110, 245",
    glowColor: "rgba(168, 85, 247, 0.28)",
    origin: "Emerged in 2021-2022 alongside the Web3 and metaverse visual trends, popularized by 3D illustration libraries and Figma community resources.",
    history: "As 3D illustration and metaverse aesthetics began dominating design feeds in 2021, designers started translating the inflated, rubbery look of 3D clay renders into CSS. The trend peaked alongside Blender and Spline 3D Web workflows, creating a bridge between illustration and UI design.",
    description: "UI elements appear to be made of soft, puffy, inflated clay material. Achieved through extreme border-radius combinations, multi-layered inner highlights, and deep outer shadows that simulate 3D volume.",
    characteristics: [
      "Heavy border-radius (28px–40px)",
      "Dual inner shadows (bright top-left, dark bottom-right)",
      "Large outer soft shadows for ground plane",
      "Bright, playful pastel color palette",
      "3D inflated volume illusion"
    ],
    advantages: "Warm, approachable, and fun. Works perfectly alongside 3D illustrations. Highly engaging for younger audiences and gamified contexts.",
    limitations: "Not appropriate for formal or enterprise contexts. Can feel childish if overused. Complex shadow combinations are difficult to balance on small screens.",
    bestUsedFor: "EdTech and learning platforms, Web3 gamified apps, children's interfaces, NFT marketplaces, casual mobile game UIs.",
    cssTechniques: `background: #ffffff;
border-radius: 30px;
box-shadow: 20px 20px 40px #b0bdd8,
            -20px -20px 40px #ffffff,
            inset 4px 4px 8px rgba(255,255,255,0.7),
            inset -4px -4px 8px rgba(0,0,0,0.04);`,
    examples: "Web3 gamified apps, Duolingo-style EdTech, Spline 3D showcases, Metaverse landing pages"
  },
  "liquid-glass": {
    id: "liquid-glass",
    name: "Liquid Glass",
    emoji: "💧",
    year: "2022 – Present",
    accentRgb: "96, 192, 255",
    glowColor: "rgba(192, 132, 252, 0.3)",
    origin: "An experimental evolution of Glassmorphism that incorporates organic fluid shapes, iridescent gradients, and blob-morphing CSS animations.",
    history: "As CSS border-radius became more expressive (supporting all 8 corners independently), designers began creating organic, fluid shapes. Combined with advanced gradient techniques and blob animation libraries, Liquid Glass emerged as a high-end aesthetic for portfolio and luxury brand websites.",
    description: "Organic, fluid glass shapes that morph and flow. Combines extreme asymmetric border-radius values with multi-stop iridescent gradients and backdrop blur to simulate light refracting through water-like glass surfaces.",
    characteristics: [
      "Asymmetric organic border-radius (e.g. 50% 20% 40% 15% / 30% 45% 25% 50%)",
      "Iridescent multi-stop radial gradients",
      "Extreme backdrop blur (30px+) with saturation boost",
      "CSS blob morphing animations",
      "High transparency with luminous inner edge highlights"
    ],
    advantages: "Visually spectacular and unique. Creates a premium luxury impression. Perfect as full-page artistic hero sections.",
    limitations: "Very complex CSS — harder to maintain. Content readability suffers at high transparency levels. Organic shapes can conflict with grid-based layouts.",
    bestUsedFor: "Creative studio portfolios, luxury brand heroes, fashion brand sites, digital art exhibitions, high-end product showcases.",
    cssTechniques: `background: linear-gradient(135deg, rgba(255,255,255,0.12), rgba(255,255,255,0.03));
backdrop-filter: blur(30px) saturate(220%);
border-radius: 50% 20% 40% 15% / 30% 45% 25% 50%;
border: 1px solid rgba(255,255,255,0.2);
box-shadow: inset 0 1px 0 rgba(255,255,255,0.2);`,
    examples: "High-fashion portfolios, Apple Vision Pro UI concepts, Luxury brand microsites, Web3 luxury NFT passes"
  },
  cyberpunk: {
    id: "cyberpunk",
    name: "Cyberpunk",
    emoji: "⚡",
    year: "2019 – Present",
    accentRgb: "0, 229, 255",
    glowColor: "rgba(0, 229, 255, 0.35)",
    origin: "Derived from 1980s sci-fi literature (William Gibson's Neuromancer), Blade Runner (1982), and reignited by CD Projekt Red's Cyberpunk 2077 (2020).",
    history: "Cyberpunk aesthetics have cycled through design culture for decades. The 2020 game launch of Cyberpunk 2077 created a massive visual design revival. Esports brands, tech startups, and gaming platforms adopted neon-on-dark, clipped polygon UI with glitch effects as a way to communicate cutting-edge technology and counter-culture identity.",
    description: "High-contrast dystopian UI dominated by neon glow on deep dark canvases. Uses angular clip-path geometry to cut sharp polygon corners, scanline overlays, and electric cyan/magenta glow effects to simulate advanced hacking interfaces.",
    characteristics: [
      "clip-path polygon geometry for corner cuts",
      "Neon cyan/yellow/magenta on pitch-dark backgrounds",
      "CSS text-shadow glow effects",
      "Scanline overlay textures (repeating-linear-gradient)",
      "ALL CAPS, monospaced or sharp sans-serif fonts"
    ],
    advantages: "Extremely high energy and memorable. Immediately communicates 'technology' and 'future'. Stands out in crowded feeds.",
    limitations: "Color fatigue with prolonged viewing. High contrast yellow text on black can cause eye strain. Not appropriate for general-purpose or corporate applications.",
    bestUsedFor: "Gaming platforms, esports portals, hackathon event sites, cybersecurity tools, NFT/blockchain gaming projects.",
    cssTechniques: `background: #070a0f;
border: 1px solid #00e5ff;
clip-path: polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 12px 100%, 0 calc(100% - 12px));
box-shadow: 0 0 20px rgba(0,229,255,0.3);
color: #ffe600;`,
    examples: "Cyberpunk 2077 official site, Twitch gaming overlays, esports team sites, hacking challenge portals"
  },
  material3: {
    id: "material3",
    name: "Material Design 3 (Material You)",
    emoji: "📱",
    year: "2021 – Present",
    accentRgb: "103, 80, 164",
    glowColor: "rgba(103, 80, 164, 0.22)",
    origin: "Designed by Google's Material Design team, announced at Google I/O 2021 and shipped with Android 12.",
    history: "Material Design was first introduced in 2014, fundamentally reshaping Android and web design. M3 (Material You) was a radical evolution — instead of prescriptive color palettes, it introduced dynamic color that extracts palette from user wallpaper. This personalization-first philosophy reflected a major shift in how design systems think about individual user expression.",
    description: "A personalized design system where the UI dynamically adapts its color scheme based on the user's wallpaper or environment. Features pill-shaped containers, expressive shapes, and an inclusive emphasis on accessibility and adaptability.",
    characteristics: [
      "Dynamic color extraction from wallpaper/content",
      "Pill-shaped rounded containers (border-radius: 100px)",
      "Tonal color palettes with subtle elevation",
      "Accessible contrast ratios across all tones",
      "Expressive motion with spring physics"
    ],
    advantages: "Highly accessible, consistent across all Google platforms, deeply researched and user-tested. Excellent for Android and cross-platform apps.",
    limitations: "Dynamic color requires platform APIs (not native CSS). Can feel generic or corporate without customization. Requires strict adherence to the complex color token system.",
    bestUsedFor: "Android applications, productivity tools, Google service integrations, enterprise dashboards, cross-platform design systems.",
    cssTechniques: `background: #fffbfe;
border-radius: 28px;
box-shadow: 0 1px 3px rgba(0,0,0,0.12),
            0 4px 12px rgba(103,80,164,0.08);
border: 1px solid rgba(103,80,164,0.12);`,
    examples: "Android 12+ system UI, Google Workspace apps, Gmail, Google Maps, Material UI v5, Jetpack Compose"
  },
  brutalism: {
    id: "brutalism",
    name: "Neo-Brutalism",
    emoji: "🧱",
    year: "2022 – Present",
    accentRgb: "0, 82, 255",
    glowColor: "rgba(245, 230, 66, 0.3)",
    origin: "Adapted from architectural brutalism (1950s concrete block buildings) into digital design, popularized by Figma's redesign and indie web creators on Twitter/X.",
    history: "Web brutalism began as a counter-reaction to the safe, polished aesthetic of Silicon Valley UI design around 2014-2016. It prioritized raw, honest structure over visual polish. Neo-Brutalism emerged around 2022 as a more accessible, colorful version — adding vibrant fills and playful personality to the raw structural aesthetic. Figma, Gumroad, and Codecademy all adopted elements.",
    description: "Raw, unapologetically bold design combining thick black borders, hard zero-blur drop-shadows offset by a fixed number of pixels, high-saturation backgrounds, and bold monospace typography. Every shadow, border, and color declares itself loudly.",
    characteristics: [
      "3–5px solid black borders on all elements",
      "Hard offset box-shadow (no blur): 6px 6px 0px #000",
      "High-saturation flat fills (yellow, orange, cyan)",
      "Monospaced or heavy sans-serif fonts",
      "Zero border-radius on most elements"
    ],
    advantages: "Immediately attention-grabbing. High accessibility due to extreme contrast. Communicates confidence and authenticity. Easy to implement and maintain.",
    limitations: "Not suitable for formal, enterprise, or healthcare interfaces. The aesthetic can feel overwhelming in content-heavy applications.",
    bestUsedFor: "Creator economy platforms, design agency portfolios, indie product launches, digital art stores, developer tools, startup landing pages.",
    cssTechniques: `background: #f5e642;
border: 3px solid #000000;
box-shadow: 6px 6px 0px #000000;
border-radius: 0;
font-family: 'Space Mono', monospace;`,
    examples: "Figma.com, Gumroad, Codecademy redesign, Untitled UI, many indie hacker product launches"
  },
  bento: {
    id: "bento",
    name: "Bento UI",
    emoji: "🍱",
    year: "2022 – Present",
    accentRgb: "56, 189, 248",
    glowColor: "rgba(56, 189, 248, 0.22)",
    origin: "Inspired by Japanese bento lunchboxes with their compartmentalized sections. Popularized by Apple's product feature announcement pages (iPhone 14, M2 chips).",
    history: "Apple began using irregular grid card layouts on their feature pages around 2021-2022 to showcase multiple device capabilities simultaneously. The design community noticed the 'bento grid' pattern and it rapidly spread across SaaS landing pages, portfolio sites, and product feature showcases as a highly effective alternative to traditional single-column feature lists.",
    description: "A modular grid system of rounded rectangular cells of varying sizes, each showcasing a distinct content block. The grid feels like a curated collection of features displayed side by side, allowing spatial comparison and visual prioritization.",
    characteristics: [
      "12-column CSS Grid with mixed cell sizes",
      "Each cell = one focused content idea",
      "Consistent gap spacing (16px-24px)",
      "Rounded cells with uniform border-radius",
      "Clear visual weight hierarchy via cell sizing"
    ],
    advantages: "Excellent for organizing complex feature sets clearly. Highly responsive and adaptable. Creates premium, editorial feel.",
    limitations: "Requires careful content planning to fill cells effectively. Can become monotonous without varied content types. Difficult to implement responsively on mobile without collapsing into single column.",
    bestUsedFor: "SaaS product feature sections, portfolio skill summaries, app feature showcases, developer tool landing pages, product comparisons.",
    cssTechniques: `display: grid;
grid-template-columns: repeat(12, 1fr);
gap: 1.5rem;
border-radius: 20px;
background: #1e293b;`,
    examples: "Apple iPhone 14 landing page, Apple M2 chip page, Raycast.com, Linear.app, Vercel product pages"
  },
  aurora: {
    id: "aurora",
    name: "Aurora UI",
    emoji: "🌌",
    year: "2022 – Present",
    accentRgb: "52, 211, 153",
    glowColor: "rgba(167, 139, 250, 0.3)",
    origin: "Inspired by the Aurora Borealis natural phenomenon, pioneered by Vercel, Next.js, and AI tool landing pages seeking an atmospheric, dreamy aesthetic.",
    history: "As AI tools and developer platforms competed for visual attention in 2022-2023, Aurora UI emerged as a distinctive alternative to standard dark themes. Vercel's redesign with shifting gradient orbs became highly influential. The technique uses multiple radial-gradient blobs with Gaussian blur to simulate the organic, ethereal glow of northern lights dancing across a night sky.",
    description: "Deep dark canvas lit by large organic gradient blobs that shift and shimmer like actual aurora borealis. Multiple overlapping radial gradients, each in a different hue, are blurred heavily with CSS filter to create a luminous, dreamlike atmosphere.",
    characteristics: [
      "Multiple radial-gradient blobs in complementary hues",
      "filter: blur(60px-100px) applied to gradient layers",
      "Deep dark background (#030712 or similar)",
      "Glassmorphic cards float above the aurora",
      "Slow CSS animations shift the aurora blobs"
    ],
    advantages: "Atmospheric, soothing, and deeply immersive. Creates a strong emotional response. Works brilliantly as a hero section backdrop.",
    limitations: "Heavy Gaussian blur filters can strain mobile GPU. Requires careful z-index management. Content must contrast sufficiently with the shifting background.",
    bestUsedFor: "AI tool landing pages, developer platform heroes, music streaming portals, creative agency showcases, luxury tech product launches.",
    cssTechniques: `/* Aurora blob overlay: */
background: radial-gradient(ellipse at 20% 30%, rgba(52,211,153,0.15), transparent 50%),
            radial-gradient(ellipse at 80% 70%, rgba(167,139,250,0.15), transparent 50%);
filter: blur(80px);
position: fixed; inset: 0; z-index: 0;`,
    examples: "Vercel.com, Next.js homepage, v0.dev by Vercel, many AI product launch pages 2023-2024"
  },
  holographic: {
    id: "holographic",
    name: "Holographic UI",
    emoji: "🌈",
    year: "2021 – Present",
    accentRgb: "200, 0, 255",
    glowColor: "rgba(0, 240, 255, 0.3)",
    origin: "Derived from holographic foil security seals on credit cards and passports, and sci-fi HUD projection interfaces seen in films like Iron Man and Minority Report.",
    history: "Holographic UI gained traction with the NFT and Web3 design wave of 2021-2022. Digital collectibles needed to feel rare, premium, and otherworldly. The iridescent sheen of holographic foil — shifting colors based on viewing angle — translated naturally into animated CSS gradients cycling through rainbow spectrums. It continues to appear in premium product cards and membership passes.",
    description: "Iridescent multi-color sheen that continuously cycles through a rainbow spectrum. Simulates how holographic foil changes color based on viewing angle using animated linear gradients and CSS background-position animations.",
    characteristics: [
      "Multi-stop linear-gradient cycling hues (pink → purple → cyan → pink)",
      "background-size: 300% 300% for animation room",
      "animation: shift background-position infinitely",
      "Metallic, high-opacity glint stripes",
      "Semi-transparent overlay for depth"
    ],
    advantages: "Uniquely eye-catching and premium. Communicates exclusivity and value. Excellent for limited-edition product presentation.",
    limitations: "Can cause visual fatigue with continuous motion. Overuse across a full UI creates overwhelming visual noise. Must be used sparingly as an accent, not a base theme.",
    bestUsedFor: "NFT collectibles, VIP membership cards, premium product badges, limited-edition digital goods, technology launch announcements.",
    cssTechniques: `background: linear-gradient(115deg, #ff007f, #7f00ff, #00f0ff, #7f00ff, #ff007f);
background-size: 300% 300%;
animation: holoShift 6s ease infinite;

@keyframes holoShift {
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
}`,
    examples: "Apple Card digital interface, NFT marketplace cards, Amex Centurion digital pass, sci-fi HUD concepts"
  },
  "dark-neon": {
    id: "dark-neon",
    name: "Dark Neon",
    emoji: "🌆",
    year: "2020 – Present",
    accentRgb: "0, 255, 204",
    glowColor: "rgba(0, 255, 204, 0.35)",
    origin: "Rooted in dark mode UI trends combined with synthwave music culture visual aesthetics and neon sign photography from Tokyo and Las Vegas.",
    history: "Dark mode became mainstream with macOS Mojave (2018) and Android 10 (2019). As developers and designers built dark interfaces, neon glow accents emerged as a way to maintain vibrancy and visual energy without light backgrounds. The aesthetic drew from lo-fi synthwave album covers and cybercafé visual cultures. Vite, Prisma, and many developer tools adopted this style.",
    description: "Deep, near-black obsidian backgrounds paired with one or two electric neon colors (typically cyan/magenta or green/purple). Neon elements glow with CSS box-shadow layers, creating the illusion of self-luminous neon tubing against darkness.",
    characteristics: [
      "Near-black background (#020205 or similar)",
      "CSS neon glow: box-shadow: 0 0 20px rgba(0,255,204,0.4)",
      "Electric cyan and magenta as primary accents",
      "Border: 1px solid neon color for container outlines",
      "Optional text-shadow for glowing headlines"
    ],
    advantages: "Extremely readable in low-light conditions. Reduces eye strain compared to light themes. The glow effects create premium, high-tech feel.",
    limitations: "Requires dark-optimized imagery. The stark contrast can feel clinical if not handled with subtle color variety. Not suitable for print-equivalent content.",
    bestUsedFor: "Developer tools, code editors, analytics dashboards, dark-mode-first apps, cybersecurity tools, creative dev portfolios.",
    cssTechniques: `background: #020205;
border: 1px solid rgba(0,255,204,0.3);
box-shadow: 0 0 15px rgba(0,255,204,0.08),
            inset 0 0 20px rgba(0,255,204,0.02);`,
    examples: "Vite.dev, Prisma ORM site, Discord dark theme, many developer tool landing pages, Linear dark mode"
  },
  retrofuturism: {
    id: "retrofuturism",
    name: "Retro Futurism (Synthwave)",
    emoji: "🚀",
    year: "2018 – Present",
    accentRgb: "255, 0, 170",
    glowColor: "rgba(255, 0, 170, 0.35)",
    origin: "Inspired by 1980s visions of the future — Outrun racing games, Tron (1982), Blade Runner (1982), and the Synthwave/Retrowave music genre revival of the 2010s.",
    history: "Synthwave music began gaining mainstream attention around 2016-2018 with artists like Carpenter Brut, Perturbator, and Kavinsky. Their album art — featuring purple/pink sunsets, neon grid landscapes, and chrome typography — became a recognizable visual language. Designers translated this into UI design as nostalgia for imagined futures. The 2018-2022 lofi aesthetic wave further cemented its popularity.",
    description: "1980s imagined-future aesthetic featuring deep magenta-purple night skies, neon pink/cyan color pairs, perspective grid floors extending to a glowing horizon, and chrome typography with heavy glow effects. The visual language mourns and celebrates the 80s idea of 'what tomorrow would look like'.",
    characteristics: [
      "Deep purple/magenta background gradients",
      "Neon pink and cyan as color pair",
      "3D grid perspective floor (CSS transform: rotateX)",
      "Chrome/metallic text with neon glow text-shadow",
      "8-bit or heavy serif fonts"
    ],
    advantages: "Strong emotional resonance through nostalgia. Immediately evokes a specific mood and era. Excellent for entertainment and music content.",
    limitations: "Very niche — doesn't work for general-purpose applications. 8-bit fonts are difficult to read at body copy sizes. The aesthetic can feel dated if not executed carefully.",
    bestUsedFor: "Retro game websites, synthwave music portals, podcast event pages, retro party invitations, gaming tournament event sites.",
    cssTechniques: `background: linear-gradient(180deg, #110022 0%, #1a0036 60%, #0a0015 100%);
border: 1px solid rgba(255,0,170,0.4);
box-shadow: 0 0 20px rgba(255,0,170,0.2), 0 0 60px rgba(0,229,255,0.08);
font-family: 'Press Start 2P', monospace;
color: #ff88dd;`,
    examples: "Synthwave music portals, DOOM tribute sites, retro gaming arcades, 80s-themed event microsites"
  },
  terminal: {
    id: "terminal",
    name: "Terminal UI (CLI Style)",
    emoji: "💻",
    year: "Timeless",
    accentRgb: "0, 255, 65",
    glowColor: "rgba(0, 255, 65, 0.3)",
    origin: "Derived directly from VT100 terminal emulators (1978), Unix CLI interfaces (1970s-80s), and the green phosphor monochrome monitors of the early computer era.",
    history: "The green-on-black terminal aesthetic has been around since the earliest days of computing. It resurged in popularity with the hacker culture of the 1990s internet, Matrix (1999), and Mr. Robot (2015-2019). In modern web design, it's adopted by developer tools, open source projects, and security-focused companies as a way to communicate technical credibility and command-line power.",
    description: "Emulates the visual appearance of a classic Unix terminal. Monospaced green text on near-black background, scanline texture overlays, blinking cursor indicators, and zero decorative border-radius. Every element looks like it could be rendered in a command-line interface.",
    characteristics: [
      "font-family: 'Fira Code' or Courier New, monospace",
      "Electric green text (#00ff41) on near-black (#020802)",
      "CSS scanline overlay with repeating-linear-gradient",
      "border-radius: 0 — sharp, hard-edged everything",
      "Optional CSS blinking cursor animation"
    ],
    advantages: "Immediately communicates technical expertise and authenticity. Extremely low visual noise. Readability is excellent for code content. Works brilliantly for developer-focused audiences.",
    limitations: "Intimidating or confusing for non-technical users. Very limited expressive range — everything looks similar. Monospace fonts reduce reading speed for long prose.",
    bestUsedFor: "CLI tool documentation sites, developer portfolio pages, hacking challenge platforms, security tool landing pages, open-source project sites.",
    cssTechniques: `background: #020802;
color: #00ff41;
font-family: 'Fira Code', monospace;
border: 1px solid rgba(0,255,65,0.3);
border-radius: 0;
/* Scanline texture: */
background-image: repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(0,255,65,0.01) 3px, rgba(0,255,65,0.01) 4px);`,
    examples: "GitHub CLI docs, Warp terminal site, Hackerrank, CTF challenge platforms, PentesterLab"
  },
  apple: {
    id: "apple",
    name: "Apple Style",
    emoji: "🍎",
    year: "2007 – Present",
    accentRgb: "0, 113, 227",
    glowColor: "rgba(0, 113, 227, 0.2)",
    origin: "Developed by Apple Inc.'s design team led by Steve Jobs and later Jonathan Ive, evolving from the original Mac OS X Aqua style (2001) through iOS 7 flat redesign (2013) to modern Apple Silicon design language.",
    history: "Apple's design philosophy has been the single most influential force in consumer software UI for two decades. The transition from skeuomorphic (2001-2013) to flat (2013-present) changed the entire industry. Modern Apple design (post-2019) focuses on spacious layouts, subtle depth through translucency, precise typography, and spring physics animations that feel physically responsive rather than mechanical.",
    description: "Ultra-precise design system emphasizing generous white space, subtle depth through translucency, meticulous typography hierarchy using San Francisco typeface, and invisible structure. Every element feels considered and intentional. 'Good design is invisible' perfectly describes Apple's philosophy.",
    characteristics: [
      "San Francisco (-apple-system) or clean sans-serif typography",
      "Generous white space and breathing room",
      "Subtle card shadows: 0 2px 16px rgba(0,0,0,0.06)",
      "Rounded corners: 18px standard, pill buttons",
      "System blue (#0071e3) as primary action color"
    ],
    advantages: "Universally trusted and legible. Works for any content type. Accessible by design. Timeless — doesn't feel trendy.",
    limitations: "Requires disciplined restraint and strong typographic hierarchy to maintain. Easily looks generic without careful spacing and typography. Without depth, can appear sterile.",
    bestUsedFor: "Product landing pages, luxury consumer tech, mobile applications, SaaS tools targeting broad audiences, medical and fintech apps.",
    cssTechniques: `background: #ffffff;
font-family: -apple-system, BlinkMacSystemFont, sans-serif;
border-radius: 18px;
box-shadow: 0 2px 16px rgba(0,0,0,0.06), 0 1px 4px rgba(0,0,0,0.03);
border: 1px solid rgba(0,0,0,0.06);`,
    examples: "Apple.com, Stripe.com, Linear.app, Vercel Dashboard, Craft Docs, Notion (light mode)"
  },
  fluent: {
    id: "fluent",
    name: "Windows Fluent Design",
    emoji: "🪟",
    year: "2017 – Present",
    accentRgb: "96, 205, 255",
    glowColor: "rgba(96, 205, 255, 0.25)",
    origin: "Developed by Microsoft Design in 2017 to create a unified visual language across Windows 10/11, Xbox, Office, and all Microsoft products.",
    history: "Microsoft's design team created Fluent Design System as a spiritual successor to Metro Design (2010-2017). Fluent introduced five key principles: Light, Depth, Motion, Material, and Scale. The centerpiece was the Acrylic material — a frosted glass blur effect simulating physical materials. Windows 11 refined this with Mica material (tinting from desktop wallpaper) and Rounded Corners for all system elements.",
    description: "A design language focused on depth, layered materials, and meaningful motion. Acrylic material (blur + tinting) creates physical depth hierarchy. Reveal effects highlight elements when the cursor approaches. Connected animations link UI transitions meaningfully across the interface.",
    characteristics: [
      "Acrylic material: backdrop-filter blur + background tint",
      "Reveal cursor highlight effect on borders",
      "Mica effect: wallpaper color tinting",
      "8px corner radius as standard",
      "Segoe UI Variable or clean system fonts"
    ],
    advantages: "Cohesive across complex enterprise applications. The layered material system scales beautifully from compact to spacious layouts. Works for both light and dark system modes.",
    limitations: "Acrylic blur is system-rendered in Windows — CSS approximations require backdrop-filter. The aesthetic feels slightly Microsoft-specific and may not suit all brand contexts.",
    bestUsedFor: "Windows desktop applications, Microsoft Teams-style enterprise tools, Xbox gaming interfaces, productivity suites, developer IDEs.",
    cssTechniques: `background: rgba(39,39,39,0.7);
backdrop-filter: blur(30px) saturate(125%);
border: 1px solid rgba(255,255,255,0.1);
border-radius: 8px;
/* Reveal highlight on hover: border-color changes */`,
    examples: "Windows 11 OS, Microsoft Teams, Xbox App, Microsoft Office Web, GitHub Copilot in VS Code"
  },
  pixel: {
    id: "pixel",
    name: "Pixel UI (8-Bit Retro)",
    emoji: "🕹️",
    year: "2015 – Present",
    accentRgb: "65, 166, 246",
    glowColor: "rgba(65, 166, 246, 0.3)",
    origin: "Directly emulates the visual style of 8-bit and 16-bit video game consoles (NES, SNES, Game Boy) and the lo-fi pixel art movement in indie game development.",
    history: "The indie game movement of the 2010s (Minecraft, Stardew Valley, Undertale, Celeste) brought pixel art back to cultural prominence. Web designers began adopting pixel art aesthetics for game studios, developer portfolios, and hackathon projects. The constraint-based beauty of pixel art — creating expressive visuals within severe resolution limits — became a design philosophy in itself.",
    description: "Emulates 8-bit game console visuals using pixelated rendering, strict flat color palettes, hard pixel borders created with step-function box-shadows, and monospaced bitmap-style fonts. The entire design is governed by a pixel grid discipline.",
    characteristics: [
      "image-rendering: pixelated on all elements",
      "Pixel borders via box-shadow: 4px 0 #000, -4px 0 #000, etc.",
      "'Press Start 2P' or other pixel fonts",
      "Flat NES-palette colors (no gradients)",
      "Zero border-radius — hard pixel edges everywhere"
    ],
    advantages: "Extremely charming and nostalgic. Perfect for game projects. Very lightweight with no complex CSS. Highly memorable and distinctive.",
    limitations: "Press Start 2P font is near-unreadable at small sizes. Very limited content density. The aesthetic boxes you into a very specific cultural context.",
    bestUsedFor: "Indie game studio websites, hackathon badges and certificates, game developer portfolios, retro arcade event sites, game jam landing pages.",
    cssTechniques: `font-family: 'Press Start 2P', monospace;
image-rendering: pixelated;
border: 3px solid #41a6f6;
box-shadow: 4px 4px 0px #000000;
border-radius: 0;
background: #252742;`,
    examples: "Indie game studio sites, itch.io featured pages, game jam sites, retro-themed hackathon portals"
  },
  minimalism: {
    id: "minimalism",
    name: "Minimalism",
    emoji: "⬜",
    year: "1950s – Present",
    accentRgb: "17, 17, 17",
    glowColor: "rgba(100, 100, 100, 0.12)",
    origin: "Rooted in the International Typographic Style (Swiss Style) of the 1950s, pioneered by designers Josef Müller-Brockmann and Massimo Vignelli. Adapted to digital UI by Google's early Material Design and Apple's iOS 7 (2013).",
    history: "Minimalism in design traces to Bauhaus (1919-1933) and Swiss design philosophy — 'less is more'. In web design, it became dominant post-2013 when iOS 7 stripped away skeuomorphic chrome. The Dieter Rams principle 'good design is as little design as possible' became a rallying cry. Modern minimalism in UI focuses on maximum content-to-chrome ratio and aggressive whitespace.",
    description: "Every element earns its place. Achieved through rigorous subtraction — removing all non-essential decoration, shadows, borders, and colors. Content, whitespace, and typography become the sole expressive tools. The result is a design that recedes into the background, letting content speak.",
    characteristics: [
      "Maximum negative space — 'white space is active space'",
      "Monochromatic or very limited 1-2 color palette",
      "High-contrast black on white typography",
      "No decorative shadows or borders",
      "Perfect typographic rhythm and scale"
    ],
    advantages: "Fastest page load times. Supreme readability and focus. Timeless — doesn't follow trends. Works across all screen sizes and resolutions.",
    limitations: "Requires extremely disciplined typographic skill to execute well. Can feel cold, corporate, or empty without skilled spacing. Very easy to accidentally produce 'lazy' rather than 'minimal'.",
    bestUsedFor: "Blogs, long-form editorial sites, architecture and photography portfolios, typography-first publications, news sites, documentation.",
    cssTechniques: `background: #ffffff;
color: #111111;
border: 1px solid #e8e8e8;
border-radius: 4px;
box-shadow: none;
font-family: 'Roboto', sans-serif;
font-weight: 400;`,
    examples: "Medium.com, The New York Times, Swiss Miss, Dieter Rams official site, Notion (minimal mode)"
  },
  maximalism: {
    id: "maximalism",
    name: "Maximalism",
    emoji: "🎆",
    year: "2022 – Present",
    accentRgb: "255, 0, 85",
    glowColor: "rgba(255, 255, 0, 0.25)",
    origin: "A deliberate rebellion against minimalism, rooted in baroque art, pop art (Andy Warhol), Memphis Group design (1981-1988), and modern streetwear brand visual identity.",
    history: "As minimalism became the default safe option for virtually all digital products in 2015-2020, designers began pushing back. Maximalism as a digital movement emerged from streetwear brands (Supreme, Palace), music festival identity design, and experimental art directors on Behance and Dribbble. Neo-Brutalism and Maximalism share DNA — both refuse to be polished and safe.",
    description: "Intentional visual overload — dense patterns, clashing color collisions, overlapping elements, rotating cards, pattern fills, and typographic explosions. Maximalism celebrates excess as expression. Nothing is subtle; everything competes for attention simultaneously.",
    characteristics: [
      "Pattern background fills (stripes, polka dots, zigzags)",
      "Multiple clashing colors simultaneously (no restrained palette)",
      "Layered, overlapping elements with rotation",
      "Bold dashed or thick borders",
      "Heavy, expressive typography at multiple conflicting scales"
    ],
    advantages: "Unforgettable visual impact. Perfectly suited for brands built on boldness. Creates immediate emotional response. Perfect for limited, high-energy product drops.",
    limitations: "Very high cognitive load — users can feel overwhelmed. Readability suffers dramatically. Navigation and hierarchy become unclear. Not suitable for long-session use.",
    bestUsedFor: "Streetwear brand drops, music festival websites, limited-edition product launches, experimental art direction, fashion editorial microsites.",
    cssTechniques: `/* Pattern background: */
background: repeating-linear-gradient(45deg, #ff0050 0px, #ff0050 20px, #7700ff 20px, #7700ff 40px);
border: 4px solid #000000;
box-shadow: 8px 8px 0px #000000;
transform: rotate(-0.5deg); /* deliberate misalignment */`,
    examples: "Supreme NYC drops, Palace Skateboards, Adult Swim visual identity, experimental fashion microsites"
  }
};

// Global state
let currentTheme = 'glassmorphism';
let isLightMode = false;

// ---- DARK / LIGHT MODE TOGGLE ----
function toggleDarkLightMode() {
  isLightMode = !isLightMode;

  // Only toggle light-mode class — DO NOT touch the theme class
  if (isLightMode) {
    document.body.classList.add('light-mode');
  } else {
    document.body.classList.remove('light-mode');
  }

  // Update ALL toggle buttons simultaneously
  document.querySelectorAll('.theme-toggle-btn').forEach(btn => {
    const icon = btn.querySelector('i');
    const label = btn.querySelector('span');
    if (icon) {
      icon.className = isLightMode ? 'fa-solid fa-moon' : 'fa-solid fa-sun';
    }
    if (label) {
      label.textContent = isLightMode ? 'Dark Mode' : 'Light Mode';
    }
  });
}

// ---- SWITCH THEME ----
function switchTheme(themeKey) {
  if (!themeData[themeKey]) return;
  currentTheme = themeKey;

  const data = themeData[themeKey];

  // Apply body class: ONLY set theme class, preserve light-mode if active
  document.body.className = `theme-${themeKey}${isLightMode ? ' light-mode' : ''}`;

  // Update cursor glow
  const cursorGlow = document.getElementById('cursor-glow');
  if (cursorGlow) {
    cursorGlow.style.background = `radial-gradient(circle, ${data.glowColor} 0%, rgba(0,0,0,0) 70%)`;
  }

  // Update particle colors
  if (typeof setParticleColors === 'function') {
    setParticleColors(data.accentRgb);
  }

  // Update active button in drawer
  document.querySelectorAll('.theme-option-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.theme === themeKey);
  });

  // Update "Explore Styles" button label dynamically
  const exploreBtn = document.getElementById('explore-style-btn');
  if (exploreBtn) {
    exploreBtn.innerHTML = `<i class="fa-solid fa-eye"></i> ${data.name} Info`;
  }

  // Fade out info panel then update
  const panel = document.getElementById('theme-info-panel');
  if (panel) {
    panel.style.opacity = '0';
    panel.style.transform = 'translateY(10px)';
    setTimeout(() => {
      renderThemeInfo(data);
      panel.style.opacity = '1';
      panel.style.transform = 'translateY(0)';
    }, 220);
  }

  // Sync playground
  if (typeof syncPlaygroundAccent === 'function') {
    syncPlaygroundAccent(`rgb(${data.accentRgb})`);
  }
}

// ---- RENDER THEME INFO ----
function renderThemeInfo(data) {
  const set = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };

  set('info-style-name', data.name);
  set('info-year', data.year);
  set('info-origin', data.origin);
  set('info-history', data.history);
  set('info-description', data.description);
  set('info-advantages', data.advantages);
  set('info-limitations', data.limitations);
  set('info-best-used-for', data.bestUsedFor);
  set('info-examples', data.examples);
  set('info-css-code', data.cssTechniques);

  const charList = document.getElementById('info-characteristics');
  if (charList) {
    charList.innerHTML = data.characteristics.map(c =>
      `<li><i class="fa-solid fa-circle-check" style="color:var(--accent-cyan); margin-right:0.5rem;"></i>${c}</li>`
    ).join('');
  }

  // Update emoji in section badge
  const emojiEl = document.getElementById('info-emoji');
  if (emojiEl) emojiEl.textContent = data.emoji;
}
