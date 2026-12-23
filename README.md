![Faultline — Claude’s research limits, by Rae ARK](docs/cover.svg)

<div align="center">

**[Read the findings](#what-changed)** · **[Android](#read-on-android)** · **[Website](#run-the-website)** · **[Privacy](docs/privacy.md)**

<kbd>Web</kbd> &nbsp; <kbd>Android 8+</kbd> &nbsp; <kbd>Offline reading</kbd> &nbsp; <kbd>Light &amp; dark themes</kbd>

</div>

# Faultline

What happens when the AI model you chose hands your research question to an older one?

**Faultline** is an independent guide by Rae ARK to Anthropic’s December 2026 research restrictions. Compare two models in the interactive routing diagram, filter five common tasks, follow the policy timeline, and compare the company’s rationale with researchers’ objections.

> [!NOTE]
> This edition covers information available on **23 December 2026**. The report stays fixed until a new edition is published.

## Follow a request

Choose a starting model and a task. Select the classifier label to inspect the decision, then switch from pretraining to fine-tuning. The illustration models the December policy. No prompt is sent to Anthropic.

## What changed?

| If you’re working on… | What to expect |
| :--- | :--- |
| Pretraining a language model | Opus 5.6 can route the request to Opus 5.5 and show a notice. |
| Fine-tuning or everyday code | These activities fall outside the stated target of this filter. |
| GPU kernels or safety research | The details matter. Open the relevant row in the report for examples. |

[Read Anthropic’s announcement](https://www.anthropic.com/news/expanding-safeguards-ai-research) · [Compare the launch notes](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6) · [Browse all sources](docs/sources.md)

## Read on Android

Open the APK on an Android 8 or newer device. Once installed, the report and privacy policy work offline. Following a source link needs an internet connection.

> [!TIP]
> For everyday use, choose the signed **APK** from a published release. The **AAB** is for store distribution. Debug builds are for testing.

## Run the website

For the prebuilt copy, serve the included `dist/` directory with any static web server.

With [Node.js 24](https://nodejs.org/) installed, open a terminal in this folder and run:

```sh
npm ci
npm run dev
```

Open the local address printed in the terminal. To publish your own copy, follow the [GitHub Pages guide](docs/publishing.md).

<details>
<summary><strong>Where do I start as a contributor?</strong></summary>

- [Update notes](docs/changes.md)

- [Project map and local development](docs/development.md)
- [Android builds and signing](docs/android.md)
- [Hosting, updates and automated checks](docs/publishing.md)
- [Source notes and editorial checks](docs/sources.md)
- [Third-party credits](docs/credits.md)

</details>

---

© 2026 Rae ARK. All rights reserved. Independent publication. No affiliation with Anthropic.
