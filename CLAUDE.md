# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

Personal portfolio site (Vue 3 + Vite, plain JavaScript, no TypeScript). All UI text, code comments, and data are in **Spanish** — keep new content and comments in Spanish to match.

## Commands

```sh
npm install        # install deps
npm run dev        # Vite dev server with HMR
npm run build      # production build to dist/
npm run preview    # serve the built dist/
```

There is no test suite, linter, or formatter configured.

## Deployment

- `.github/workflows/jekyll-gh-pages.yml` builds (`npm ci && npm run build`) and deploys `dist/` to GitHub Pages on every push to `main`. Day-to-day work happens on `dev`.
- `public/_redirects` (`/* /index.html 200`) is a Netlify-style SPA fallback for history-mode routing.
- **Base path mismatch to be aware of:** `vite.config.js` sets `base: '/'` (a commented-out GitHub Pages base is left there), while `src/router/index.js` uses `createWebHistory('/Portafolio/')`. Changing the hosting target requires keeping these two in sync.

## Architecture

- **Single-page, section-based home.** `src/views/Home.vue` stacks the section components from `src/components/` (inicio, experiencia, sobre-mi, proyectos, habilidades, certificados, formulario, footer). Navigation in `header.vue` scrolls to section anchors (`#inicio`, `#proyectos`, `#contacto`, …) rather than changing routes.
- **Routes** (`src/router/index.js`): `/` (Home), `/proyecto/:id` (`proyectoDetalle.vue`, where `id` is the **array index** into `proyectosData`), and `/links` (a link-in-bio page; `meta.hideHeader` makes `App.vue` hide the header).
- **Content lives in `src/data/`, not in components.** To add/edit projects, certificates, or social links, edit `proyectosData.js`, `certificadosData.js` (field schema documented at the top of the file; newest first), or `redesSocialesData.js`. Image/PDF paths in these files are absolute paths into `public/` (e.g. `/proyectos/...webp`, `/certificados/...jpg`, `/iconos/...png`).
- **Theming:** light/dark uses Bootstrap 5.3's native `data-bs-theme` on `<html>`. An inline script in `index.html` applies the saved theme (`localStorage.theme`, migrating the legacy `darkMode` key) before paint; `src/composables/useTheme.js` holds module-level shared state and toggles/persists it. Custom CSS variables in `src/style.css` derive from Bootstrap's `--bs-*` variables, so prefer those tokens over hard-coded colors so both themes work.
- **Third-party libraries are loaded in two ways:** Bootstrap CSS/JS bundle, Font Awesome kit (icons via `fa-solid`/`fa-brands` classes), Google Fonts, WOW.js and AOS are loaded from CDNs in `index.html`; AOS and animate.css are also imported/initialized via npm in `src/main.js`. Bootstrap JS components (modals, carousels — e.g. the project modal in `proyectos.vue`) rely on the CDN bundle and `data-bs-*` attributes, not on a Vue wrapper.
- **Contact form** (`formulario.vue`) sends via EmailJS directly from the browser; the form field names (`emailjs_name`, `emailjs_email`, `emailjs_message`, `project_type`) must match the variables in the EmailJS template.
- Components mix Options API (`Home.vue`, `proyectoDetalle.vue`) and `<script setup>`; styles are per-component `<style>` blocks plus global `src/style.css`. The `@` alias resolves to `src/`.
