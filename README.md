# Sehar Mughal — Portfolio

Personal portfolio built with React 18, Vite, Tailwind CSS, GSAP (ScrollTrigger), Framer Motion and a Spline 3D hero scene. The contact form sends email through EmailJS.

## Setup

```bash
npm install
cp .env.example .env   # optional: override the EmailJS IDs
npm run dev
```

### Environment variables (optional)

The contact form has the EmailJS IDs built in as defaults, so it works on any host (Vercel, GitHub Pages) with no setup. Set these only to point the form at a different EmailJS account:

| Variable | Where to find it |
| --- | --- |
| `VITE_EMAILJS_SERVICE_ID` | EmailJS dashboard → Email Services |
| `VITE_EMAILJS_TEMPLATE_ID` | EmailJS dashboard → Email Templates |
| `VITE_EMAILJS_PUBLIC_KEY` | EmailJS dashboard → Account → API keys |

These IDs are not secrets: they ship to the browser by design. In the EmailJS dashboard, restrict allowed origins to your site's domain and enable rate limiting to prevent abuse.

## Scripts

- `npm run dev`: start the dev server
- `npm run build`: production build into `dist/`
- `npm run preview`: serve the production build locally
- `npm run lint`: run ESLint
- `npm run deploy`: build and publish `dist/` to GitHub Pages

`vite.config.js` uses `base: './'`, so the build works from any sub-path (for example `username.github.io/repo/`). Files in `public/` must be referenced with `import.meta.env.BASE_URL`, not a leading `/`.

## Structure

```
src/
  App.jsx                 page layout and section anchors
  components/
    Header.jsx            nav, mobile menu, "Hire Me"
    HeroSection.jsx       typewriter headline and lazy-loaded Spline scene
    AboutSection.jsx      intro, parallax stars, tech logo marquee
    Experience.jsx        work timeline (edit the `experiences` array)
    Project.jsx           project cards (edit the `projects` array)
    ContactSection.jsx    pinned scroll animation with contact CTA
    ContactModal.jsx      shared EmailJS contact form
    Footer.jsx, ProgressBar.jsx, customCursor.jsx
  utils/motion.js         Framer Motion variants
```
