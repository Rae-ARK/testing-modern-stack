# GitHub publishing

1. Extract the project. Commit its contents at the repository root, including the hidden `.github` folder, lockfile and Gradle wrapper. Keep private keys outside the checkout.
2. Use `main` as the default branch, or edit both workflow branch checks and triggers.
3. Under **Settings → Pages → Build and deployment**, choose **GitHub Actions**. Confirm the intended audience before enabling Pages. A Pages deployment may be publicly accessible.
4. Push to main or run **Website** manually on main. Open the deployment URL from the workflow summary. The policy lives at `privacy.html` beside the report.

| Automation | Trigger | Output |
| --- | --- | --- |
| Website | Pull request, main or manual | Build check, deployment only from main outside pull requests |
| Android debug | Pull request, main or manual | Test APK in workflow artifacts |
| Android release | New version tag | Signed assets and checksums in GitHub Releases |
| Dependabot | Weekly | Update proposals for npm, Android Gradle and GitHub Actions |

Dependabot uses `.github/dependabot.yml`. Review proposed updates and keep Capacitor packages on matching majors. Enable security alerts separately in repository settings if desired. No automatic merge is configured.

If publishing fails, inspect the first failed step, confirm Pages is enabled, and check environment restrictions and Actions permissions. See [GitHub Pages documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).
