# Plain Spoken

A free humanizer and AI-text checker that runs entirely in your browser. Paste stiff, AI-sounding writing, see what gives it away, and rewrite it to sound like a person wrote it. No account, no subscription, no word limit — and nothing is ever uploaded.

**Live pages:** the site opens on the home page (`public/index.html`), and the tool lives at `/app.html`.

## What's inside

- **AI-detection check** — scores text from 0 to 100 for how AI-generated it reads, then shows the evidence: over 100 weighted AI-tell phrases, sentence-rhythm flatness, missing contractions, long sentences and repeated openers. Flagged phrases appear as chips and the worst sentences are highlighted.
- **Humanizer** — rewrites flagged phrases into plain words, swaps formal vocabulary, adds contractions and varies sentence rhythm. Five tones: Natural, Casual, Polished but human, Bold and Academic-safe. Press *Another version* for a different rewrite.
- **Before/after scores** — every rewrite is checked again so you can see the improvement.
- **Website** — a landing page with a live before/after proof sheet, a how-it-works guide with a tone table and tips, an FAQ and a plain-language privacy page.

Everything is static HTML, CSS and JavaScript. There is no build step, no backend, no tracking and no third-party requests. Text and settings are kept only in the browser's local storage, and the textarea has a **Clear** button.

## Project layout

```
public/
  index.html          Home page
  app.html            The humanizer tool (loads the app shell in engine/)
  how-it-works.html   Guide: checks, score, tones, rewriter, tips
  privacy.html        Privacy statement
  site.css            Website styles
  site.js             Website behaviour (mobile nav, proof-sheet examples)
  app.config.js       App name, look and screen
  custom.js           Detector, rewriter and the tool's UI
  theme.css           App palette ("paper" look)
  engine/             App shell (rendering, routing, settings)
  wrangler.jsonc      Config for Cloudflare Workers static assets
  freecode.jsonc      Freecode workspace metadata
```

## Run it locally

Serve the `public/` folder with any static file server, for example:

```sh
python3 -m http.server 8000 --directory public
```

Then open <http://localhost:8000>. Opening `public/index.html` straight from disk also works, since all paths are relative.

## Deploy to GitHub Pages

A workflow is included at `.github/workflows/deploy-pages.yml`. In short:

1. Create a new repository on GitHub and upload the contents of this folder to the default branch (`main`).
2. In the repository, open **Settings → Pages** and set **Source** to **GitHub Actions**.
3. Push to `main` (or run the workflow from the **Actions** tab). The site is published at `https://<your-username>.github.io/<repo-name>/`.

All links in the site are relative, so it works from a repository subpath as well as from a custom domain.

## Honest limits

The 0–100 score is an explainable estimate built from common AI writing patterns — not a certified AI detector. Short texts are noisy, detectors disagree with each other, and no tool can guarantee a score. The rewriter is a set of plain-language rules, not a chatbot: it changes wording, not meaning. Use it to polish your own drafts and follow the rules of your school, employer or publisher.

## License

See [LICENSE](LICENSE).

