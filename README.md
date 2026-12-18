# Semicolon Web — Static Landing Page (Angular 22)

A static, multi-section landing page for **Semicolon Africa**, rebuilt with Angular 22 as a learning exercise. This was my first Angular project: the goal was to understand how an Angular workspace is scaffolded, how its folder structure is organised, and how components are generated and registered.

> **Note:** This is a learning project. The page content and design were adapted from an earlier non-Angular version of the same site that I built previously, and copied over section by section in order to focus on learning the Angular workflow itself (scaffolding, component generation, component registration, and styling conventions).

## What the page contains

The landing page is composed of standalone components rendered in `src/app/app.html`:

| Component | Section |
| --- | --- |
| `app-header` | Site header / navigation bar |
| `app-hero` | Hero banner with headline, tagline and CTAs, plus a hero animation |
| `app-what-we-do` | Two-card overview of services for individuals and businesses |
| `app-learn-more` | Promo section for Enum (learn, hire & train platform) |
| `app-global-brands` | Grid of partner and client brand logos |
| `app-testimonial` | Customer testimonial card |
| `app-newsletter` | Newsletter sign-up form (name, email, subscribe button) |
| `app-footer-menu` | Footer link columns (businesses, individuals, about, contact) |
| `app-socials` | Social media icons and brand imagery |
| `app-footer` | Copyright bar |

## Tech stack

- [Angular 22](https://angular.dev/) (standalone components, signals-ready)
- [TypeScript](https://www.typescriptlang.org/) ~6.0
- Plain CSS (component-scoped stylesheets + global CSS custom properties in `src/styles.css`)
- [Vitest](https://vitest.dev/) for unit tests
- [Prettier](https://prettier.io/) for formatting

## Project structure

```
semicolon-web/
├── angular.json               # Angular CLI workspace configuration
├── package.json
├── public/
│   ├── favicon.ico
│   └── images/                # All static assets (brand logos, icons, hero gif)
└── src/
    ├── index.html             # App shell HTML
    ├── main.ts                # Bootstrap entry point
    ├── styles.css             # Global styles, CSS variables, button classes
    └── app/
        ├── app.ts             # Root component (registers all child components)
        ├── app.html           # Root template composing the page sections
        ├── app.css            # Root component styles
        ├── app.config.ts      # Application providers (router, error listeners)
        ├── app.routes.ts       # Route table (currently empty — single page)
        ├── app.spec.ts        # Root component unit test
        └── components/        # One folder per page section
            ├── header/        # header.ts / .html / .css / .spec.ts
            ├── hero/
            ├── what-we-do/
            ├── learn-more/
            ├── global-brands/
            ├── testimonial/
            ├── newsletter/
            ├── footer-menu/
            ├── socials/
            └── footer/
```

## Getting started

### Prerequisites

- Node.js (an LTS release; Angular 22 requires Node 20.19+ or 22.12+)
- npm

### Install and run

```bash
# install dependencies
npm install

# start the dev server
npm start        # or: ng serve
```

Open `http://localhost:4200/` in your browser. The app reloads automatically when source files change.

### Build for production

```bash
npm run build    # or: ng build
```

Build artifacts are written to `dist/`.

### Run unit tests

```bash
npm test         # or: ng test
```

Runs the unit tests with Vitest.

## Key concepts practised in this project

- **Scaffolding an Angular workspace** with the Angular CLI (`ng new`) and understanding what each generated file does.
- **Generating components** with `ng generate component <name>` — each component gets its own folder with `.ts`, `.html`, `.css`, and `.spec.ts` files.
- **Registering standalone components** by importing them into the parent component's `imports` array (`src/app/app.ts`) and placing their selectors (`<app-hero />`, etc.) in the parent template.
- **Component-scoped styling** versus global styles, using CSS custom properties (`:root` variables in `src/styles.css`) for a consistent design system.
- **Serving static assets** from `public/` and referencing them with absolute paths (e.g. `/images/hero-gif.gif`).

## Possible next steps

- Convert anchor placeholders into real routes with the Angular Router (`app.routes.ts`).
- Wire the newsletter form up with Angular Forms (`ReactiveFormsModule`) and validation.
- Break the large brand-logo grid into a data-driven `@for` loop.
- Add e2e tests.

## Additional resources

- [Angular documentation](https://angular.dev/)
- [Angular CLI overview and command reference](https://angular.dev/tools/cli)
