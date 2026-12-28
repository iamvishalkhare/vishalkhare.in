# vishalkhare.in

Personal website, built with [Astro](https://astro.build) and published with GitHub Pages.

```sh
npm install
npm run dev       # work on the site at http://localhost:4321
npm run build     # type check, then build into dist/
npm test          # layout, accessibility and behaviour (build first)
npm run links     # check external links (build first)
```

Merging into `main` tests the site and publishes it. If a test fails, the live site stays as it is.

- **Text and links:** `src/data/site.ts`. Desktop and mobile share it.
- **Styles:** `src/styles/base.css` is shared, `mobile.css` applies up to 900px and `desktop.css` from 901px.
- **Contact form:** set `formEnabled` and `formEndpoint` in `src/data/site.ts` once a backend exists.
- **Sharing image and icons:** `scripts/make-images.mjs` redraws them.
