# Sound Garden Landing Page (GitHub Pages)

Static, 4-language (`en`, `sv`, `fa`, `ar` with automatic RTL) landing page + hosted `privacy.html` and `terms.html` ready for **GitHub Pages**.

## 1. Enable GitHub Pages (one-time setup)

1. Push this repository (including `.github/workflows/pages.yml` and `landing/`) to GitHub on branch `main`.
2. Open your repository on GitHub → **Settings** → **Pages**.
3. Under **Build and deployment → Source**, choose **GitHub Actions**.
4. GitHub Actions will automatically publish `landing/` on every push to `main` (or trigger it manually under **Actions → Deploy Sound Garden Landing Page → Run workflow**).

Your hosted legal URLs for App Store Connect & Google Play Console will then be live at:
- `https://<your-github-username>.github.io/<repo-name>/privacy.html`
- `https://<your-github-username>.github.io/<repo-name>/terms.html`

## 2. Add App Store & Google Play Links Later

Open `landing/index.html` and fill in `STORE_LINKS` near the top of the `<script>` block:

```js
const STORE_LINKS = {
  appStore: 'https://apps.apple.com/app/idYOUR_APP_ID',
  googlePlay: 'https://play.google.com/store/apps/details?id=one.vafa.sound_garden',
};
```

While empty (`''`), both buttons cleanly display **Coming soon** in all 4 languages without dead links.

## 3. Edit and preview

Open index.html locally. Use ?lang=fa, ?lang=ar, ?lang=sv or ?lang=en to preview a locale. The four dictionaries live in languages.js, the eight world catalogs in worlds.js, styles in garden.css and interactions in garden.js. The piano uses the eight local app samples. The 9-second meadow preview plays on request. The page uses no microphone or analytics.
