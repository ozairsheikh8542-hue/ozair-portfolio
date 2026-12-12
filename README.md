# MD Ozair Siddique — AI Automation Engineer Portfolio

Static neo-brutalist portfolio for **MD Ozair Siddique** (AI automation engineer based in New Delhi), built around a lightweight root `index.html` with Vite static asset bundling and deployed on Cloudflare Workers (`https://ozair-portfolio.zarhamm88.workers.dev/`).

## Stack & Structure

- `index.html` — Single-entry HTML document with inline styles, accessible controls (`dialog`, keyboard/swipe gallery navigation, `aria-current` scrollspy, dark/light theme persistence), `prefers-reduced-motion` support, and deferred Three.js `r128` hero/background scene.
- `public/assets/` — Static resume PDF (`MD_Ozair_Siddique_Resume.pdf`), compressed demo video (`hospital-ai-voice-receptionist-demo.mp4`), WebP poster/responsive screenshots (`200w`, `480w`, `760w`, full `1280w`), and source `.jpg` assets.
- `public/fonts/`, `public/vendor/` — Self-hosted Space Grotesk / Space Mono `.woff2` subsets and local `three.min.js` (`r128`) loaded with `defer`.
- `public/favicon.svg`, `public/og-image.png`, `public/robots.txt`, `public/sitemap.xml` — SEO, structured data, and share assets served cleanly from root `/`.
- `vite.config.ts` — Minimal Vite static build configuration emitting `dist/`.

## Local Development

```bash
npm install
npm run dev      # Start Vite dev server
npm run build    # Build production bundle into dist/
npm run preview  # Preview dist/ locally
```

## Deployment

Cloudflare Workers auto-deploys static assets emitted to `dist/`. When updating the CV, replace `public/assets/MD_Ozair_Siddique_Resume.pdf` and rebuild.
