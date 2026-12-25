# Petite Abby's Grand Bakery

Double-click `start-website.bat` to see the site, or run:

    npm install
    npm run dev

`npm run build` creates the `dist` folder to put online. Every push to `main` publishes the site to https://astronil.github.io/petite-abbys-bakery/ through `.github/workflows/deploy.yml`. For a custom domain, set `base` in `vite.config.js` to `/`.

## Replace before launch

- `src/data/site.js`: address, phone, email, social links, story, Abby's introduction and quote, and customer reviews. Search for `SAMPLE`.
- `src/data/products.js`: menu, descriptions, sizes and prices (sample prices in Canadian dollars)
- `src/pages/Home.jsx`: remove the "Sample note" label once the reviews are real
- `public/images`: the photos, listed in PHOTO-CREDITS.md
- `index.html`: remove the `noindex` line so search engines can list the site

The order form is a demo. Nothing is sent. The place to connect a real one is `submit` in `src/components/Checkout.jsx`.
