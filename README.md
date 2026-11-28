# computation-not-found.github.io

Portfolio site, built with [Astro](https://astro.build) and deployed to GitHub Pages.

## Run it

```sh
npm install
npm run dev      # http://localhost:4321, drafts visible
npm run build    # static site in dist/, drafts hidden
npm run check    # type-check content and pages
```

## Add things

- **A project:** add `src/content/projects/<slug>.md`. The frontmatter is defined in
  `src/content.config.ts` (`status` is one of `live`, `video`, `download`, `code-only`, `soon`).
  Write the body as Problem → Approach → Result (with numbers) → What I'd do next.
- **A post:** add `src/content/blog/<slug>.md`. Posts with `draft: true` show in `npm run dev`
  only.
- **Images:** put them in `public/images/` and reference them as `/images/<name>`.

## Deploy

Pushing to `release` runs `.github/workflows/deploy.yml`, which builds the site and publishes
it to GitHub Pages. In the repository settings, set **Pages → Source** to **GitHub Actions**.
