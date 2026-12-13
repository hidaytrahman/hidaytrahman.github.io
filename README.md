# Hidayt Rahman Portfolio

A responsive, accessible personal portfolio for Hidayt Rahman, a Software Engineer IV and Frontend Architect based in Delhi, India.

- Live site: https://hidaytrahman.github.io/
- Repository: https://github.com/hidaytrahman/hidaytrahman.github.io

## Overview

The current application is a single-page portfolio built with React and Vite. It presents Hidayt's profile, selected work, frontend principles, career journey, capabilities, writing, and contact information.

The portfolio is intentionally content-driven: most visible copy, project metadata, career milestones, capability groups, articles, and social links are stored in one central module at `src/core/data/portfolio.js`. The UI is implemented in `src/App.jsx`, and its layout and visual design live in `src/App.css`.

## App Features

### Portfolio sections

- Hero with role, location, introduction, current organization, languages, and calls to action
- Profile highlights for experience, architecture focus, and languages
- Selected work with project category filters
- Expandable project notes with technology tags and source/demo links
- Frontend principles with expandable details
- Career journey with selectable role tabs
- Capability/toolkit groups
- Writing list linking to DEV Community articles
- Contact area with email and social links
- Footer with dynamic current year

### Interactions

- Project filters: `All work`, `Tools`, `Open source`, and `Experiments`
- Expand/collapse project details
- Expand/collapse architecture principles
- Career role tabs with mouse and keyboard navigation
- Light/dark theme toggle
- Theme persistence through `localStorage`
- Automatic light/dark preference detection using `prefers-color-scheme`
- In-page navigation and anchor links
- External links opened safely with `target="_blank"` and `rel="noreferrer"`

### Accessibility and responsive behavior

- Skip-to-content link
- Semantic page sections, navigation, tabs, and labels
- Keyboard-operable career tabs with Arrow, Home, and End support
- Visible focus styles
- Responsive layouts for desktop, tablet, and mobile
- Reduced-motion support
- Theme-aware CSS variables and dark-theme styles

## Technology

### Active application stack

- React 19
- React DOM 19
- Vite 6
- JavaScript with JSX
- CSS3 with custom properties, responsive media queries, CSS animations, and `color-mix()`
- Browser APIs (`localStorage`, `matchMedia`, DOM focus management)
- Google Fonts (`DM Sans`, `DM Mono`, and `Playfair Display`)

### Project tooling

- Node.js 20 or newer (`package.json` engine requirement)
- Yarn 1.x with a committed `yarn.lock`
- `@vitejs/plugin-react`
- GitHub Actions for pull-request builds and GitHub Pages deployment
- `gh-pages` for the package-level deployment command

### Declared legacy/supporting libraries

The repository also declares libraries used by older, currently unmounted profile/CV components:

- TanStack React Query
- Axios
- styled-components and polished
- React Carbon UI
- React Modal
- React Insta Stories
- html2pdf.js
- Moment
- Phosphor React
- React Animations
- Web Vitals

These libraries are retained for the legacy component tree under `src/components/`. The active `src/App.jsx` entry point does not import that tree.

## Architecture

```text
src/
├── App.jsx                 # Active single-page portfolio component
├── App.css                 # Active page layout, themes, animations, and responsive styles
├── main.jsx                # React DOM entry point
├── index.css               # Global reset and focus/selection styles
├── App.test.js             # Legacy CRA-style app test
├── core/
│   ├── data/
│   │   └── portfolio.js    # Central content and portfolio metadata
│   ├── utils.js            # Legacy utility functions
│   └── utils.test.js       # Legacy utility tests
└── components/             # Older profile/CV/styled component tree

public/                     # Favicons, app icons, manifest, robots.txt, and images
index.html                  # HTML shell, metadata, social metadata, and root mount
vite.config.js              # Vite plugins, aliases, build output, and root base
webpack.config.js           # Legacy webpack source-map configuration
.github/workflows/          # PR build check and master-to-GH-Pages deployment
```

### Runtime flow

1. `index.html` loads `/src/main.jsx`.
2. `src/main.jsx` creates a React root and renders `App`.
3. `App.jsx` imports all visible content from `src/core/data/portfolio.js`.
4. React state controls the theme, project filter, expanded project, open principle, and active career role.
5. `App.css` provides the complete visual system, including theme variables and responsive behavior.

The current app has no backend, API calls, or runtime data fetching. It is a static frontend whose content is compiled into the production bundle.

## Content Management

Edit `src/core/data/portfolio.js` to update:

- Name, role, location, email, organization, languages, quote, and introduction
- Profile highlights
- Projects, categories, summaries, descriptions, stacks, GitHub URLs, and demos
- Frontend principles
- Career roles and focus areas
- Capability groups
- DEV Community writing links
- Social links

UI structure and styling are maintained in `src/App.jsx` and `src/App.css`.

## Local Development

### Requirements

- Node.js 20 or newer
- Yarn 1.x

### Install and run

```bash
yarn install --frozen-lockfile
yarn dev
```

Vite prints the local development URL in the terminal, usually `http://localhost:5173`.

### Other commands

| Command | Purpose |
| --- | --- |
| `yarn dev` | Start the Vite development server |
| `yarn build` | Create a production bundle in `dist/` |
| `yarn preview` | Preview the production bundle locally |
| `yarn deploy` | Run `gh-pages -d dist` to publish `dist/` |
| `yarn test` | Run the declared React Scripts test command |
| `yarn test:coverage` | Run the declared coverage command |

The production build is configured with:

- `outDir: dist`
- `base: /`
- React plugin support
- Aliases for `core`, `components`, and `react-query`

## Testing Status

The repository contains:

- `src/App.test.js`, a legacy Create React App-style test that expects a "Learn React" link and does not match the current portfolio UI
- `src/core/utils.test.js`, tests for legacy utility functions

The package scripts currently invoke `react-scripts`, but `react-scripts` is not declared in `devDependencies`. As a result, `yarn test` and `yarn test:coverage` are not currently a working test setup. The active Vite build is the verified production check.

## Deployment

The repository has two GitHub Actions workflows:

- `.github/workflows/pr.yml` runs on pull requests to `master` and performs a frozen Yarn install followed by `yarn build`.
- `.github/workflows/workflow.yml` runs on pushes to `master`, builds the app with Node 20, and deploys `dist/` to the `gh-pages` branch using `JamesIves/github-pages-deploy-action`.

The site is served from the repository root at `https://hidaytrahman.github.io/`.

The package also provides `yarn deploy`, which uses `gh-pages -d dist` directly.

## Public Assets and Metadata

`index.html` includes:

- Site title and description
- Keywords
- Open Graph title, description, type, and URL
- Theme color and viewport configuration
- Favicons, touch icons, mask icon, and web manifest
- The React module entry point

The `public/` directory contains the favicon set, app icons, manifest files, robots configuration, and portfolio images.

## Legacy Code

`src/components/` contains an older profile application with:

- GitHub profile/repository fetching
- DEV Community article fetching
- Stories
- CV rendering and PDF download
- styled-components theming
- reusable cards, typography, skills, stats, and footer/header components

This component tree is not mounted by the current `src/main.jsx` or `src/App.jsx`. It remains in the repository as legacy/reference code and may require its own runtime setup and dependency configuration.
