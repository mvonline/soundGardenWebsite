# Sound Garden Landing Page (GitHub Pages)

The static landing page presents 117 offline games across eight worlds in 11 languages. All games are open for the first seven days. One game per world stays free, including My Little Garden in the Studio.

Version 1.3.0 adds Milo and Lila’s home, a garden, a local album and six islands. The paw on the main map opens the house. The book in Piano, Painting and Cars opens three optional variations, and finished creations go home on their own. The landing section uses the existing friends and world illustrations. Verify the copy in all 11 languages and keep publication aligned with app availability.

The Big & Small game now explores four early measurement ideas through pictures: size, length, weight and amount of water. The landing page describes the comparisons without numbers, scores or timers. Keep that copy aligned if the game interaction changes.

Connect the Dots offers 30 selectable outline drawings with varied reveal colors and a shuffled Next order. Stars now has twelve constellation patterns and waits for the child to choose when to continue. The landing page describes both experiences in all 11 languages.

Background music keeps playing as you move between screens. Music pauses during listening and singing games. Families can mute music and sound effects independently. The landing page demonstrates the flower piano and meadow without requesting microphone access or using analytics.

The [watercolor design guide](../.agents/skills/sound-garden-watercolor/SKILL.md) covers the art and sound direction. The hero uses `assets/sky-garden.webp`. Keep both cats on the right half of the source image so the phone crop shows both faces. Desktop RTL mirrors only the artwork. The eight site-specific WAVs use a short pitch sweep over a steady musical note. App samples are independent.

## 1. Enable GitHub Pages (one-time setup)

1. Push this repository (including `.github/workflows/pages.yml` and `landing/`) to GitHub on branch `main`.
2. Open your repository on GitHub → **Settings** → **Pages**.
3. Under **Build and deployment → Source**, choose **GitHub Actions**.
4. GitHub Actions will automatically publish `landing/` when a push to `main` changes `landing/**` or the Pages workflow (or trigger it manually under **Actions → Deploy Sound Garden Landing Page → Run workflow**).

Your hosted legal URLs for App Store Connect & Google Play Console will then be live at:
- `https://<your-github-username>.github.io/<repo-name>/privacy.html`
- `https://<your-github-username>.github.io/<repo-name>/terms.html`

## 2. Add App Store & Google Play Links Later

Open `landing/index.html` and fill in `STORE_LINKS` in the inline script near the bottom:

```js
const STORE_LINKS = {
  appStore: 'https://apps.apple.com/app/idYOUR_APP_ID',
  googlePlay: 'https://play.google.com/store/apps/details?id=one.vafa.sound_garden',
};
```

While empty (`''`), both buttons cleanly display **Coming soon** in all 11 languages without dead links.

## 3. Edit and preview

Open `landing/index.html` locally. Use the language menu or append `?lang=fa` to override the saved language. Supported codes are `en`, `sv`, `es`, `de`, `fr`, `it`, `tr`, `ja`, `zh`, `fa` and `ar`. Persian and Arabic use right-to-left layouts. Piano notes stay in ascending order from left to right.

- Edit translations in `languages.js` and the game catalog in `worlds.js`. Keep English fallback text in `index.html` in sync.
- Edit styling in `garden.css` and interactions in `garden.js`. The meadow preview runs for nine seconds on request.

## 4. Check the flower piano

Move the mouse across the flowers. Each key should bounce once and play its local WAV sample, stopping the previous note. Leave and re-enter a key to replay it. If the browser blocks audio on a fresh visit, click a flower once to enable sound.

On touchscreens, tap a flower. With a keyboard, use Tab and Enter or Space. Check that the flower responds even when muted and gives a smaller pulse with reduced motion enabled.

Recent play updates add twelve constellation patterns and 30 Connect the Dots drawings, child-chosen variations in creative play, and a 24-animal jigsaw with 2-, 4-, 6- and 8-piece layouts. The landing copy is localized in all 11 supported languages. Keep puzzle controls, animal count and creative-game examples aligned with the app.

The app's shared SVG pop feedback was corrected so animated objects keep their authored positions. Brush Teeth and Wash Hands now respond to contact on each individual tooth or hand mark; Little Doctor keeps the current plush patient until the child chooses another. The landing page now presents all 117 games (including Little Clock Match with 24-hour AM/PM cycle, Day & Clock Routine with quiz mode, Hidden Boats, Carrot Garden Hints, Ladybug Meadow, Doll Dress-Up Boutique, Little Laundry with 8 garments & drum spin, Feed Little Baby with animated milk bottle, and the Interactive 4-Room Dollhouse).

The newer games now follow Bath Time's visual craft direction through shared watercolor environments and a selected Milo/Lila companion, while keeping each game's own setting and interactive subject. The landing hero already uses the same watercolor family; keep future screenshots and featured game art aligned with the app after the product designer reviews the refactor.

Version 1.12.1 (Build 17) keeps in-progress HTML games running when families mute or unmute sound (cancelling active sound effects immediately on mute) and hardens Jigsaw and Ring Stacker touch, keyboard, and idle performance.
