# Portfolio — Project Plan

A one-page portfolio for Mohammed Alafifi. The goal is not to impress with
effects; it is to make a busy visitor understand, within seconds, who he is,
what he can build, and how to reach him — then back that up with real work.

Reference points for restraint and structure: Brittany Chiang's one-page
portfolio (clear sections, selected work, obvious contact) and the minimalism
of Lee Robinson / Paco Coursey (typography and spacing do the work, motion is
quiet). The visual identity is Mohammed's own: an engineering blueprint on paper —
off-white ground, slate ink, one engineering-blue accent, mono schematic
labels. Identity anchors are his real record: Computer Engineering at IUG,
Gaza, Arabic/English bilingual work, and his certificates (AI with the IEEE
Student Branch, ICDL, English Level 12, Tawjihi Scientific 97.1%).

## Audience

1. **Recruiters / hiring managers** scanning for a junior front-end developer:
   need positioning, stack, proof of shipped work, and a contact path fast.
2. **Clients / collaborators** with a project in mind: need to see relevant,
   finished work and a low-friction way to start a conversation.
3. **Peers and the university community**: need links to code and live sites.

## Positioning

One line, stated in the hero and repeated nowhere verbatim:

> Computer engineering, applied to the web.

Supporting facts (all verified, nothing invented): fourth-year Computer
Engineering student at the Islamic University of Gaza; based in Gaza,
Palestine; foundations Java, Python, SQL, Git; learning JavaScript, React,
Next.js; Arabic native, English certified Level 12 (Excellent); projects
built with assistance while learning.

## Sitemap (single page, anchored sections)

| #   | Section  | Job it does                                                                                                                         |
| --- | -------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| —   | Header   | Name, section links, one contact CTA. Sticky, quiet.                                                                                |
| —   | Hero     | Name, one-line positioning, status line, primary CTA (projects), secondary CTA (contact), GitHub link, portrait, quick facts strip. |
| 01  | About    | Short narrative: studies, what he builds, how he works. Facts list + education/certification credibility block.                     |
| 02  | Skills   | Grouped, honest skill list. No proficiency bars, no percentages.                                                                    |
| 03  | Projects | Selected work as short case studies (see content model).                                                                            |
| 04  | Contact  | One clear ask, email (visible + copy button), LinkedIn, GitHub.                                                                     |
| —   | Footer   | Name, location, same three contact links. Nothing else.                                                                             |

Rules: every section earns its place; no testimonials, logos, counters, or
metrics that cannot be verified; contact is reachable from header, hero, and
footer without scrolling.

## Content model (`src/data.ts`, typed interfaces)

- `profile` — name, role, positioning, status, email, GitHub, LinkedIn,
  location, university.
- `heroMeta[]` — three quick facts under the hero CTAs.
- `facts[]` — About definition list (term / value / note).
- `education[]` — credential entries: title, institution, detail, period.
  Currently: BEng Computer Engineering (fourth year, IUG) and English
  Language Level 12 (Smart International Center, Excellent, 2022).
- `skillGroups[]` — title, one-line blurb, skills.
- `projects[]` — case studies. Each project carries:
  - `tag` / `status` — e.g. "Live", "In practical use".
  - `context` — the problem or need, in plain language.
  - `built` — what was actually built.
  - `outcome` — current status / who it serves. Qualitative only; no
    invented numbers.
  - `stack[]` — tech tags.
  - `links[]` — live site and/or source, same-tab anchors.
  - Privacy rule: the electricity system is described at system level only —
    no resident names, no readings, no private screenshots.

Content lives in data, presentation lives in components. Adding a project is
one object in `data.ts`, not new markup.

## Design system

Tokens are CSS custom properties in `src/styles/global.css`; section styles
consume tokens, never raw values, for anything repeated.

- **Color**: paper off-white background (`--bg`), white panels, hairline
  borders (`--line`), three slate ink levels (`--ink`, `--ink-2`, `--ink-3`),
  one accent: engineering blue (`--accent`). No gold, no gradients/glow;
  faint blueprint grid in the hero only. A semantic dark variant follows
  `prefers-color-scheme`; there is no manual theme toggle.
- **Type**: Public Sans for display/UI/body; IBM Plex Mono for schematic
  labels ([01] sections, P-01 projects, fig. 01 portrait). Scale via tokens: `--text-xs` … `--text-xl`,
  display sizes with `clamp()`, all font sizes in `rem` for text scaling.
  Body 1.03125rem / 1.65 line-height. Mono is reserved for schematic
  annotations, section/project indexes, tags, and stack labels.
- **Spacing**: 4px-based scale (`--space-1` … `--space-8`); section rhythm
  `--section-pad`; content max-width `--max` (1120px).
- **Radius**: small 4–6px corners throughout; no pills.
- **Motion**: one reveal pattern (fade + 18px rise, 0.7s, small stagger),
  hover lifts ≤3px, underline grow on nav links. Nothing loops, nothing
  parallaxes. `prefers-reduced-motion` disables all of it.

## Component architecture

```
src/
  main.tsx            entry; imports styles in cascade order
  App.tsx             composition + skip link + landmarks
  data.ts             typed content model (single source of truth)
  hooks/useReveal.ts  IntersectionObserver reveal; content visible by default
  components/
    Header.tsx  Hero.tsx  About.tsx  Skills.tsx  ProjectVisual.tsx
    Projects.tsx  Contact.tsx  Footer.tsx
    SectionHead.tsx   numbered section heading
    Icons.tsx         inline SVG icons (no icon font/library)
  styles/             one CSS file per section + global/responsive/reveal
public/
  Profile.jpeg         real portrait, face unchanged
  favicon.svg         MA monogram
```

No UI framework, no CSS-in-JS, no animation library. React is used for
composition and the one interactive element (copy-email); everything else is
semantic HTML that would read correctly with JS disabled after hydration.

## Accessibility checklist

- [x] Skip-to-content link; `header` / `main` / `footer` landmarks;
      sections labelled by their headings (`aria-labelledby`).
- [x] Visible `:focus-visible` ring (accent blue, offset) on every interactive
      element; full keyboard path through nav, CTAs, project links.
- [x] Touch targets ≥ 44px; text contrast: body ink on bg ≥ 7:1,
      secondary and tertiary ink ≥ 4.5:1 in light and dark.
- [x] `prefers-reduced-motion`: no reveal offset, no smooth scroll,
      no transitions.
- [x] Meaningful `alt` on the portrait; decorative SVGs `aria-hidden`;
      copy-email feedback via `aria-live` status.
- [x] Content is visible by default — reveal animation only pre-hides
      below-fold elements and has a safety timeout.

## Performance checklist

- [x] Static build, no runtime data fetching; JS is React + app code only.
- [x] Fonts: two families, `display=swap`, preconnect; subset weights only.
- [x] Portrait has explicit `width`/`height` (no layout shift) and is the
      only image; icons are inline SVG.
- [x] No external scripts, trackers, or embeds.

## SEO / sharing checklist

- [x] Unique `<title>` and meta description stating name, role, university.
- [x] Canonical URL; Open Graph + Twitter card tags (title, description,
      type, url, image = portrait).
- [x] `theme-color` matching the background; SVG favicon (MA monogram).
- [x] Semantic heading order: one `h1`, section `h2`s, project `h3`s.

## Tooling

- `npm run dev` — Vite dev server.
- `npm run typecheck` — `tsc -b --noEmit` equivalent via build config.
- `npm run lint` — ESLint (flat config, typescript-eslint, react-hooks).
- `npm run format` — Prettier over `src/` and root configs.
- `npm run build` — type-check + production build into `docs/`.

## Deployment

GitHub Pages serves the `main` branch `/docs` folder of
`MohammdAlAfifi/Portfolio`; Vite `base` is `/Portfolio/` and `outDir` is
`docs`, so the committed build is what visitors get at
https://mohammdalafifi.github.io/Portfolio/. Workflow: change source →
`npm run lint && npm run build` → commit source and `docs/` together.
External links are plain same-tab anchors (no `target="_blank"`), because
in-app browsers such as WhatsApp's silently block new-tab links.

## Roadmap (in order, only when real)

1. **Resume PDF** — one-page CV in `public/`, linked from hero and contact.
2. **More projects** — add case studies as real work ships; retire weaker
   ones rather than growing the list indefinitely.
3. **Writing** — short build notes per project (decisions, trade-offs) once
   there is something specific to say; link from the case study.
4. **Custom domain** — if/when purchased, point Pages at it and update
   canonical/OG URLs and `base`.
5. **Analytics** — only if a decision depends on it; prefer none.
