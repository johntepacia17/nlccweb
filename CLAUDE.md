# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Website for New Life Community Church, Inc. (Mandaue City, Cebu): a client-only React 19 + Vite single-page app in plain JavaScript. Needs Node 22.22 or newer.

## Commands

```powershell
npm run dev        # dev server on port 5173 (also the "dev" entry in .claude/launch.json)
npm run build      # production build in dist/
npm run preview    # serve the built site
npm run lint       # ESLint
npm test           # all tests once (npm run test:watch to watch)
npx vitest run src/content.test.jsx                      # one file
npx vitest run src/content.test.jsx -t "four classes"    # tests matching a name
```

## Architecture

**App shell.** `main.jsx` provides `BrowserRouter`, fonts and global styles. `App.jsx` renders the route table in `routes.jsx` with `useRoutes(ROUTES, location)`, keyed by pathname inside `AnimatePresence`; scroll-to-top and focus on `#main` happen between the exit and enter animations. Pages are lazy-loaded default exports, wrapped in an `ErrorBoundary` and `Suspense` inside `Layout` (header, main, footer).

**Modules.** `src/modules/<page>/` holds a page plus its own `components/`, `data/` and `hooks/`; anything used by more than one page goes in `modules/common/`. Each component has a folder with its `.module.css`, its test, and an `index.js` re-export. Import across modules through the `@modules` alias (defined in `vite.config.js`), and within a module by relative path.

**Content is separate from markup.** Church facts and wording live in `common/constants/` and each module's `data/`, and several pages render the same constants. The "Edit content" table in `README.md` maps each kind of content to its file; keep it current. `VISION`, `MISSION` and `CORE_VALUES` are the church's official statements, so keep their wording unless asked to change it. The beliefs text is a summary of common Baptist beliefs that church leadership has not yet approved.

Outside those files, the meta description and theme color in `index.html` and the colors in `public/favicon.svg` are written out by hand.

**Ministry ids tie content to visuals.** `exalt`, `engage`, `edify`, `equip` and `evangelize` are used as data `id`s, color tokens in `styles/tokens.css` (with an optional `--on-<id>` text color), and `MinistryIcon` path keys. `ministryColors(id)` sets `--accent` and `--on-accent` for component CSS to use.

**Styling.** CSS Modules on top of `styles/tokens.css` and `global.css`. The palette is three brand colors plus the ministry accents; other shades are `color-mix` of them. `Section` (`tone`: light, tint, dark), `PageHero` and `Reveal` provide the shared page layout and scroll effects.

**Motion.** `MotionConfig reducedMotion="user"` covers the app. Animations it does not disable, such as scroll parallax and the `clipPath` draw-in in `OrgChart`, check `useReducedMotion` themselves.

**Org chart.** `about/data/structure.js` positions boxes and SVG connector paths by hand on a 1000×940 canvas, so moving a box means updating `CONNECTORS` too.

**Beliefs page is intentionally hidden.** `/beliefs` still works by direct address, but is left out of `NAV_LINKS` and nothing on the home page links to it. `App.test.jsx` asserts it is absent from the main nav.

## Tests

Vitest with jsdom and Testing Library; globals are not enabled, so import `describe`, `it` and `expect` from `vitest`. Use `test/renderWithRouter.jsx` to render at a route. `test/setup.js` skips animations and stubs `IntersectionObserver`, `scrollTo` and `matchMedia`. App-level tests preload the lazy page modules in `beforeAll` to avoid first-run timeouts.

## Hosting

Routing is client-side, so the host must serve `index.html` for unknown paths (`vercel.json` does this on Vercel). Photos in `public/images/` are referenced through `common/constants/images.js`; record their sources in `public/images/CREDITS.md`.
