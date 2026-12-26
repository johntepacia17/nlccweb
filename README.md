# New Life Community Church website

A React (Vite) website for New Life Community Church, Inc., Mandaue City, Cebu.

## Run it

Needs Node 22.22 or newer.

```powershell
npm install
```

```powershell
npm run dev
```

| Command | What it does |
|---|---|
| `npm run build` | Production build in `dist/` |
| `npm run preview` | Serve the built site locally |
| `npm test` | Run the tests |
| `npm run lint` | Check code style |

## Edit content

| What | File |
|---|---|
| Address, service time, map, Facebook link | `src/modules/common/constants/church.js` |
| Menu links | `src/modules/common/constants/navigation.js` |
| Photos | `src/modules/common/constants/images.js` and `public/images/` |
| Vision, mission, core values | `src/modules/common/constants/identity.js` |
| Commitment classes | `src/modules/common/constants/strategy.js` |
| Organization chart | `src/modules/about/data/structure.js` |
| Beliefs | `src/modules/beliefs/data/beliefs.js` |
| Statements of Faith | `src/modules/faith/data/statements.js` |
| History timeline | `src/modules/about/data/timeline.js` |
| Colors and fonts | `src/styles/tokens.css` |

The meta description and theme color in `index.html`, and the colors in `public/favicon.svg`,
are written out separately; update them too if those values change.

## Code layout

Code is grouped by module under `src/modules/`. Shared pieces live in `common`; each component has
its own folder with its styles and tests.

## Hosting

The site uses client-side routing. The host must serve `index.html` for unknown paths, or a direct
visit to `/beliefs` will fail. `vercel.json` handles this on Vercel.

## Before launch

- Church leadership should review the beliefs and page text. The beliefs are a summary of commonly
  held Baptist beliefs, not an official NLCC statement.
- Replace the stock photos with real church photos where possible.
