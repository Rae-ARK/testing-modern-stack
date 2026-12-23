# Development

Use Node.js 24 and npm. Run commands from the project root.

| Command | Result |
| --- | --- |
| `npm ci` | Restore exact dependencies from the lockfile |
| `npm run dev` | Local Vite server |
| `npm run build` | Produce the website and standalone privacy page in `dist/` |
| `npm run preview` | Serve the last production build |
| `npm run android` | Rebuild the website and sync the bundled files and native plugins |

Vue 3 mounts the template in `index.html`. Edit the report, filters and source list in `main.js`. Keep source indexes aligned when reordering entries. Tailwind scans both files through PostCSS. Theme tokens and responsive breakpoints live in `style.css`. The cover graphic in `art.js` projects Three.js geometry onto a 2D canvas once per theme change. It needs no animation loop or remote assets.

Vite builds both HTML entry points with relative asset URLs for project subpaths and Capacitor. Avoid hardcoded root paths. Keep the app identifier synchronized in Capacitor, the Java package, Android resources and Gradle. Change native sources outside generated directories.

## Before publishing

- [ ] Test at 360, 768 and 1440 CSS pixels with both themes.
- [ ] Use Tab and Enter to open the menu, filters and disclosures.
- [ ] Check all citations, dates and policy claims against the originals.
- [ ] Load the privacy page directly under the intended hosting prefix.
- [ ] Test a fresh Android install in airplane mode and follow an external link after reconnecting.
- [ ] Review the merged manifest, license notices and privacy statement after adding dependencies.
