# semicolon-web

A rebuild of the Semicolon Africa landing page in Angular 22. This is my first Angular project. I'd already built the same page once without a framework, so I copied the sections over one by one and focused on learning the Angular workflow: how the CLI scaffolds a workspace, how components are generated and registered, and how templates bind to component data.

## Pages and sections

The app now runs through the router. `src/app/app.html` keeps the shell (header, footer menu, socials, footer) and renders the routed page with a `<router-outlet />`:

- `/` — Home: hero, what-we-do, the Enum promo, brand grid, testimonial, newsletter
- `/careers` — testimonial section for now
- `/about-us` — brand grid for now

The page sections live in `src/app/components/`, one folder each:

- `app-header` — nav bar; the "join talent pool" button opens a modal form
- `app-hero`, `app-what-we-do`, `app-learn-more`, `app-global-brands`, `app-testimonial`, `app-newsletter` — the home page sections
- `app-footer-menu`, `app-socials`, `app-footer` — footer stack

A few components are shared building blocks rather than page sections:

- `app-button` — renders an `<a>` when given an `href`, otherwise a native `<button>` that emits a `pressed` event
- `app-input` — labelled text field with `label`, `type` and `placeholder` inputs and an `[(inputValue)]` two-way binding
- `app-talent-pool-modal` — the join-the-talent-pool form, opened from the header, emits `closed` and `submitted`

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
    ├── main.ts                # bootstrap entry
    ├── styles.css             # global styles and CSS variables
    └── app/
        ├── app.ts             # root component, header/footer shell + router outlet
        ├── app.html
        ├── app.css
        ├── app.config.ts      # providers (router, error listeners)
        ├── app.routes.ts      # '', careers, about-us
        ├── app.spec.ts
        ├── pages/             # routed pages composing the section components
        │   ├── home/
        │   ├── careers/
        │   └── about-us/
        └── components/        # page sections plus shared button/input/modal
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
- Loops in templates with `*ngFor`: the header nav and the brand grid render from arrays on the component class instead of hard-coded markup.
- Property binding with `[routerLink]="link.url"`, importing `RouterLink` into the component, and adding `provideRouter([])` to unit tests that render anything router-bound.
- Routing: `provideRouter(routes)` in app config, `<router-outlet />` in the shell template, `routerLinkActive` for highlighting the current nav item.
- Custom events with `@Output` and `EventEmitter`: the shared button emits `pressed`, the modal emits `closed` and `submitted`, and the parent decides what to do.
- Two-way binding by hand: an `inputValue` input paired with an `inputValueChange` output is what makes `[(inputValue)]` work, no FormsModule needed.
- Template reference variables (`#field`) for reading a DOM element's value straight in the template.
- The `@if` control flow blocks need no `imports` entry, unlike `*ngIf`/`*ngFor`.
- Stopping event bubbling with `$event.stopPropagation()` so clicks inside the modal don't fall through to the backdrop.

## Still to do

- Routes for the Individuals, Businesses and Impact nav links; they currently point at paths that don't exist yet.
- Give the careers and about-us pages real content instead of borrowing home page sections.
- Validation on the talent pool form, and actually sending the submitted payload somewhere.
- Wire the newsletter form up with reactive forms and validation.
- e2e tests.
