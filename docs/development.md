# Development

Use Node.js 24 and npm. Run commands from the project root.

| Command | Result |
| --- | --- |
| `npm ci` | Restore exact dependencies from the lockfile |
| `npm run dev` | Local Vite server |
| `npm run build` | Produce the website and standalone privacy page in `dist/` |
| `npm run preview` | Serve the last production build |
| `npm run android` | Rebuild the website and sync the bundled files and native plugins |

## Rendering and data

Edit the report in `src/report.json`. Each task, event and argument names a reference by ID. Update the reviewed date and check citations whenever the text changes. The build checks the references, HTML output and gzip budgets (50 KB for initial JavaScript and 190 KB including WebGL).

Vite compiles the Vue components. After bundling, `scripts/render.mjs` renders the report into static HTML. Vue hydrates that HTML on the device. The local dev server mounts a fresh app, so test the production build to inspect prerendering.

The optional scene in `src/scene.js` uses WebGL 2. Each of the three paths batches 64 strands into a single line draw and a particle draw. Shader time drives the light pulses. A shared blend value changes path intensity. The render loop stops when paused, offscreen or hidden. Reduced motion starts paused. Without WebGL, the selectors drive an SVG. Without JavaScript, the article, sources, native disclosures and a static route remain available.

## Browser checks

Run `npx playwright install --with-deps chromium --only-shell` once, then `npm run check`. Set CHROMIUM_PATH to use an existing browser. Playwright runs against a production preview served under a GitHub Pages style subpath. The tests exercise the selectors, labels, disclosures, reduced motion, accessibility checks and static fallbacks. Automated checks cannot replace device or screen reader testing.

Vite builds both HTML entry points with relative asset URLs for project subpaths and Capacitor. Avoid hardcoded root paths. Keep the app identifier synchronized in Capacitor, the Java package, Android resources and Gradle. Change native sources outside generated directories.

## Before publishing

- [ ] Test at 360, 768 and 1440 CSS pixels with both themes.
- [ ] Use Tab and Enter to open the menu, filters and disclosures.
- [ ] Check all citations, dates and policy claims against the originals.
- [ ] Load the privacy page directly under the intended hosting prefix.
- [ ] Test a fresh Android install in airplane mode and follow an external link after reconnecting.
- [ ] Review the merged manifest, license notices and privacy statement after adding dependencies.
