# mainloop.works

The portfolio site at [mainloop.works](https://mainloop.works), showing Lewis Heidrick's public projects in the Mainloop "Amber Terminal" identity. It has featured projects with screenshots, the Home Assistant integrations and add-ons with their brand icons and badges, the other public projects, an about section and contact details. The site is dark only and static: one page, every asset served from the build, no analytics and no requests to other hosts.

![The mainloop.works page at 1440 pixels wide](docs/screenshots/desktop.png)

| | |
|---|---|
| Stack | Vite, React 19, TypeScript and Tailwind CSS v4, built to `dist/` |
| Requires | Node.js 22 or later with npm (the Pages build uses 22) |
| Documentation | this README and [src/components/README.md](src/components/README.md) |
| License | [Magic UI components, MIT](LICENSES/magicui.txt) |
| Contributing | the commands under Running it: `npm run lint` and `npm run build:local` must pass |

## Quick start

```
npm ci
npm run dev:local
```

Expected result: Vite prints a local address (`http://localhost:5173/`), and the page shows the hero, the stats row and the project cards from the fixture.

## Where the data comes from

The project list is `projects.json`, written by site-gen in [heidrickla.github.io](https://github.com/heidrickla/heidrickla.github.io) from the public GitHub repositories. `scripts/fetch-projects.mjs` runs before every dev server and build:

- By default it downloads `https://heidrickla.github.io/projects.json` and every image it names into `src/data/projects.json` and `public/img/`. It accepts only image paths of the form `img/<name>` from that origin and card links to `https://github.com/`.
- With `PROJECTS_JSON=<path>` it reads a local copy instead and copies the images from the `img/` folder beside it.

Any failure (no network, a missing file, a field of the wrong type, an image that cannot be fetched) stops the build with a message naming the URL or path. There is no fallback to older data. `src/data/` and `public/img/` are generated and not committed.

`tests/fixtures/` holds a copy of `projects.json` and its images for local builds and the forge check.

## Running it

```
npm ci
PROJECTS_JSON=tests/fixtures/projects.json npm run dev
```

`npm run dev:local` does the same with the fixture. `npm run build:local` type-checks (`tsc -b`) and builds `dist/` from the fixture; `npm run build` does the same from the published `projects.json`. `npm run lint` runs ESLint on the site's own code and scripts. `npm run preview` serves `dist/`.

## Deploying

`.github/workflows/pages.yml` builds from the published `projects.json` and deploys `dist/` to GitHub Pages on every push to main, every day at 10:07 UTC and by hand, so the site follows new repositories without a commit. `public/CNAME` sets the custom domain mainloop.works. The forge runs `.gitea/workflows/check.yml`: install, lint and a build from the fixture, with no deploy.

## Components and licenses

Four [Magic UI](https://magicui.design) components (MIT): Retro Grid behind the hero, Number Ticker in the stats row, Border Beam on the featured cards and Magic Card for the spotlight on every card. They are the upstream sources unchanged, configured through props; `src/components/README.md` records where each came from and how it is used. The license text is in `LICENSES/magicui.txt`.

Every animation stops under `prefers-reduced-motion: reduce`: the grid draws one still frame, the tickers show their final numbers, and the beams, spotlight and cursor blink are off.

## Design

- Palette: ink `#101014` (page), panel `#17181D` (cards), amber `#F2A33C` (accent, links, cursor), bone `#E8E3D8` (text), hairline borders `#23252C`. The brand's mute `#6B6E78` is 3.7:1 on ink, under the 4.5:1 that text needs, so secondary text uses `#8A8D97` (5.7:1 on ink, 5.4:1 on panel).
- Type: the wordmark and labels in Cascadia Code, Consolas or ui-monospace; body text in Segoe UI or the system sans. No web fonts.
- The glyph is the open loop with its gap at 6 o'clock; the blinking cursor belongs to the wordmark only. `public/favicon.svg` is the glyph on an ink tile.

`docs/screenshots/` holds the page at 1440 by 900 and 390 by 844, and at 1440 with reduced motion.
