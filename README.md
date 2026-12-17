# Gavin Sturm — portfolio

Personal portfolio for a Forward Deployed Engineer. Static site built with [Astro](https://astro.build), deployed to GitHub Pages.

Live: https://gavindsturm.github.io/gavinsturm_portfolio/

## Edit the content

All copy lives in [`src/data/site.ts`](src/data/site.ts): stats, projects and case studies, experience, and the notes under Thoughts. Items marked `TODO(gavin)` need confirming. Contact details are in `src/data/contact.ts`.

## Run it locally

```sh
npm install
npm run dev      # http://localhost:4321/gavinsturm_portfolio/
npm run build    # outputs to dist/
```

## Deploy

Every push to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes it to Pages. The site address and base path are set in `astro.config.mjs`.

The previous hand-written version of the site is kept on the `old-site-backup` branch.
