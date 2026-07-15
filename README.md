# Buildozer — Landing Page

Marketing site for **Buildozer**, the field-ready money tracker for construction
contractors and site managers. Log expenses by voice, see real-time profit on
every project, and work offline on any site. Bilingual English + Arabic (full RTL).

A single-page, dependency-free static site (HTML + CSS + vanilla JS) — no build
step, deployed straight to GitHub Pages.

## Structure

```
index.html      # all page content, semantic sections
styles.css      # design system (mirrors the app's v2 dark theme tokens)
app.js          # sticky nav, mobile menu, EN/AR toggle, scroll-reveal
assets/         # brand marks (from the app's assets/branding)
.nojekyll       # serve files verbatim on GitHub Pages
```

## Develop locally

No tooling required — open `index.html`, or serve the folder:

```bash
python -m http.server 8080
# then visit http://localhost:8080
```

## Design

- **Palette / type:** reuses the Buildozer app's v2 dark theme — Construction
  Orange `#FF6D00` on a slate field, Inter (Latin) + Cairo (Arabic), Material
  Symbols icons.
- **Bilingual:** every visible string carries `data-en` / `data-ar`; the language
  toggle swaps text and flips the document to RTL.
- **Accessible:** semantic landmarks, keyboard-navigable, honours
  `prefers-reduced-motion`.

## Related

- App source: [a-3isa/WizeSite](https://github.com/a-3isa/WizeSite)
