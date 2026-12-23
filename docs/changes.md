# Incremental update · December 2026

The article is now prerendered. Select a model and a task to compare fallback behavior. The diagram runs locally and includes motion controls. The publication keeps its original app ID, authorship, offline assets and privacy page.

## Apply to the original project

Place the patch beside the project directory. From the project root on a clean branch run:

```sh
git apply --check ../Faultline.inc.patch
git apply ../Faultline.inc.patch
npm ci
npm run build
npm run preview
```

If the check fails, compare local changes against the original distribution before applying. Generated files are excluded. Use `npm run android` before rebuilding the native app. The existing installed APK will not update from a website deployment.

See [development](development.md) for the browser suite and [Android](android.md) for the new release numbering and optional debug key. The GitHub Pages workflow runs the tests before deployment.
