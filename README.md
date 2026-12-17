# Mohammed Alafifi — Portfolio

Personal portfolio website of **Mohammed Alafifi**, a fourth-year Computer Engineering
student at the Islamic University of Gaza, still learning JavaScript and frameworks such as React and Next.js,
practicing with every new project; projects were built with assistance while learning with every new project.

🌐 **Live site:** https://mohammdalafifi.github.io/Portfolio/

## Tech stack

- **React 19** + **TypeScript**
- **Vite 6** (dev server and build)
- Plain **CSS**, split into per-section files under `src/styles/`
- No UI framework — hand-written components and styles

## Project structure

```
├── PLAN.md                 # project plan: audience, design system, roadmap
├── index.html              # Vite entry page
├── vite.config.ts          # base '/Portfolio/', build output -> docs/
├── public/
│   ├── Profile.jpeg         # portrait photo
│   └── favicon.svg         # MA monogram
└── src/
    ├── main.tsx            # app entry, imports all CSS files
    ├── App.tsx             # page composition
    ├── data.ts             # profile, skills, projects, certification data
    ├── hooks/
    │   └── useReveal.ts    # scroll-reveal animations
    ├── components/
    │   ├── Header.tsx  Hero.tsx  About.tsx  Skills.tsx
    │   ├── Projects.tsx  Contact.tsx  Footer.tsx
    │   ├── SectionHead.tsx  Icons.tsx  ProjectVisual.tsx
    └── styles/             # global, nav, hero, sections, about,
                            # certification, skills, projects, contact,
                            # footer, reveal, responsive
```

## Featured projects

- **CyberAwareGaza** — bilingual cybersecurity awareness and risk-evaluation platform
  for academic institutions in Gaza. Live: https://cyberawaregaza.vercel.app
- **Electricity Usage Management System** — Arabic RTL system for weekly home-use and
  water-pumping electricity readings, summaries, and Excel exports. Private/internal
  system — live link not publicly shared.

## Version 1.1.0

Apple HIG-informed accessibility and craft pass: corrected small-text contrast,
system dark appearance, mobile section menu, 44px touch targets, scalable `rem`
type, reduced repetition, consistent contact naming, and anonymized project
schematics (no private electricity data or live link).

## Development

```bash
npm install
npm run dev      # local dev server
npm run lint     # ESLint
npm run typecheck
npm run format   # Prettier
npm run build    # type-check + production build into docs/
npm run preview  # preview the production build
```

## Deployment

GitHub Pages serves the `main` branch `/docs` folder, so the production build is
committed under `docs/`. After changing source files, run `npm run build` and commit
the updated `docs/` together with the source changes.

## Contact

- Email: mohammedahmedalafifi@gmail.com
- GitHub: https://github.com/MohammdAlAfifi
- LinkedIn: https://www.linkedin.com/in/mohammed-a-alafifi/
