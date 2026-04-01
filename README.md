# 🌿 Yucca Café — Static Next.js Site

A plant-filled, chill study café website built with **Next.js 14 (App Router)**, **TypeScript**, and **Tailwind CSS**. Fully static export. Framer Motion wired and ready.

---

## Project Structure

```
yucca-cafe/
├── app/
│   ├── globals.css        # Brand tokens, Google Fonts, utility classes
│   ├── layout.tsx         # Root layout + metadata
│   └── page.tsx           # Page composition
├── components/
│   ├── Navbar.tsx         # Responsive sticky navbar, mobile menu
│   ├── Hero.tsx           # Full-screen hero with logo placeholder
│   ├── Features.tsx       # Study-friendly features grid
│   ├── FeatureCard.tsx    # Individual feature card (sub-component)
│   └── FranchiseCTA.tsx   # Franchise CTA + full footer
├── lib/
│   └── motion.ts          # Centralised Framer Motion variants
├── public/                # Static assets (logo.svg, og-image.png, etc.)
├── tailwind.config.js     # Brand colour tokens, fonts, keyframes
├── next.config.js         # Static export config
├── tsconfig.json
└── postcss.config.js
```

---

## Getting Started

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # Static export → ./out/
```

---

## Brand Tokens

| Token         | Value     | Usage                        |
|---------------|-----------|------------------------------|
| `cream`       | `#F5F5DC` | Page background, text on dark |
| `green`       | `#2D4739` | Primary text, buttons         |
| `green-dark`  | `#1A2D23` | Footer, hero gradient         |
| `green-mid`   | `#3D6150` | Hero gradient mid             |
| `green-pale`  | `#A8C5B5` | Accents, decorative           |
| `moss`        | `#7D9E6E` | Italic highlights             |
| `bark`        | `#6B4F3A` | Warm accent                   |

Fonts: **Playfair Display** (display) · **DM Sans** (body) · **DM Mono** (labels)

---

## Activating Framer Motion

All components have Framer Motion integration points commented out. To activate:

1. Framer Motion is already in `package.json` — just `npm install`.

2. Open `lib/motion.ts` — all variants are defined and exported.

3. In each component, uncomment the import and swap tagged elements:

```tsx
// Navbar.tsx example
import { motion, AnimatePresence } from "framer-motion";
import { navbarVariants, mobileMenuVariants } from "@/lib/motion";

// Replace <header> with:
<motion.header variants={navbarVariants} initial="hidden" animate="show">

// Replace mobile menu div with:
<AnimatePresence>
  {menuOpen && (
    <motion.div variants={mobileMenuVariants} initial="closed" animate="open" exit="closed">
```

4. For scroll-triggered sections (Hero, Features), use:
```tsx
import { staggerContainer, fadeUp } from "@/lib/motion";

<motion.div variants={staggerContainer} initial="hidden" whileInView="show" viewport={{ once: true }}>
  <motion.h1 variants={fadeUp}>...</motion.h1>
</motion.div>
```

---

## Adding the Logo

Replace the SVG placeholder in `components/Hero.tsx`:

```tsx
import Image from "next/image";

// Replace the <svg> inside the logo wrapper div with:
<Image src="/logo.svg" alt="Yucca Café" width={64} height={64} priority />
```

Place `logo.svg` in `/public/`.

---

## Deployment

This is a fully static site (`output: "export"`). Deploy the `./out` folder to:
- **Vercel** (recommended — drop `output: "export"` and let Vercel handle it)
- **Netlify** — drag & drop `./out`
- **GitHub Pages** — push `./out` to `gh-pages` branch
