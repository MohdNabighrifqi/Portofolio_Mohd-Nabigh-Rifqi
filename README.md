# Mohd Nabigh Rifqi — Portfolio

Personal portfolio of **Mohd Nabigh Rifqi**, Information Technology graduate (Universitas Muhammadiyah Yogyakarta), BNSP Certified System Analyst, and Certiport IT Specialist in Software Development.

The site covers experience (internship, thesis, and capstone projects), campus organizations, skills, and certifications, in **English and Bahasa Indonesia** (switch in the bottom-right corner).

## Tech

- [Astro](https://astro.build) (static output) with React for the header
- Tailwind CSS v4
- GSAP for small UI transitions
- [`serve`](https://www.npmjs.com/package/serve) for production hosting

## Run locally

Requires Node.js 22.12 or newer.

```sh
npm install
npm run dev      # dev server at http://localhost:4321
npm run build    # production build into dist/
npm start        # serve dist/ on $PORT (default 3000)
```

## Deploy

Deployed on [Railway](https://railway.com) from this repository: Railway runs `npm run build`, then `npm start`. Every push to `main` triggers a new deploy.

## Project structure

```text
src/
  components/
    sections/      Hero, Experience (TheDrive), About (TechStack), Certifications, Marquee
    layout/        Footer
    blocks/        Site header (React)
    LangSwitch.astro, T.astro   EN/ID switch and bilingual text helper
  i18n.ts          Language types and helpers
  layouts/         Page layout, meta tags, global styles
  assets/          Photo, certificates, project screenshots
public/            CV (PDF)
```
