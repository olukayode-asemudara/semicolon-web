# semicolon-web

A rebuild of the Semicolon Africa landing page in Angular 22. This is my first Angular project. I'd already built the same page once without a framework, so I copied the sections over one by one and focused on learning the Angular workflow: how the CLI scaffolds a workspace, how components are generated and registered, and how templates bind to component data.

## Sections

The page is a stack of standalone components composed in `src/app/app.html`:

- `app-header` — navigation bar
- `app-hero` — headline, tagline, CTAs, and a hero animation
- `app-what-we-do` — two cards, one for individuals and one for businesses
- `app-learn-more` — promo section for Enum (learn, hire & train platform)
- `app-global-brands` — grid of partner and client logos
- `app-testimonial` — customer testimonial card
- `app-newsletter` — sign-up form (name, email, subscribe)
- `app-footer-menu` — footer link columns
- `app-socials` — social icons and brand imagery
- `app-footer` — copyright bar

## Stack

- Angular 22, standalone components
- TypeScript ~6.0
- Plain CSS: component-scoped stylesheets plus global custom properties in `src/styles.css`
- Vitest for unit tests, Prettier for formatting

## Layout

```
semicolon-web/
├── angular.json               # CLI workspace config
├── package.json
├── public/
│   ├── favicon.ico
│   └── images/                # logos, icons, hero gif
└── src/
    ├── index.html             # app shell
    ├── main.ts                 # bootstrap entry
    ├── styles.css             # global styles and CSS variables
    └── app/
        ├── app.ts             # root component, registers the section components
        ├── app.html           # composes the page sections
        ├── app.css
        ├── app.config.ts      # providers (router, error listeners)
        ├── app.routes.ts      # route table, still empty
        ├── app.spec.ts
        └── components/        # one folder per page section (header, hero, ...)
```

## Running it

```bash
npm install
npm start        # dev server on http://localhost:4200/
```

```bash
npm run build    # production build to dist/
npm test         # unit tests with Vitest
```

## What I've learnt so far

- Scaffolding with `ng new` and what each generated file is actually for.
- Generating components with `ng generate component <name>`; each one gets its own folder with `.ts`, `.html`, `.css`, and `.spec.ts` files.
- Registering standalone components by importing them into the parent's `imports` array and dropping their selectors into the parent template.
- Component-scoped styles versus global ones, and keeping the design consistent with `:root` variables in `src/styles.css`.
- Serving static assets from `public/` with absolute paths like `/images/hero-gif.gif`.
- Loops in templates with `*ngFor`: the header nav renders its items from a `links` array on the component class instead of hard-coding them in the HTML.
- Property binding with `[routerLink]="link.url"`, importing `RouterLink` into the component, and adding `provideRouter([])` to unit tests that render anything router-bound.

## Still to do

- Add real routes in `app.routes.ts`; the header links point at paths like `/individuals` that don't exist yet.
- Wire the newsletter form up with reactive forms and validation.
- Replace the hard-coded brand grid with a loop over a logos array.
- e2e tests.
