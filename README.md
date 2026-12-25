# Petite Abby's Grand Bakery

Double-click `start-website.bat` to see the site, or run:

    npm install
    npm run dev

`npm run build` creates the `dist` folder to put online. Every push to `main` publishes the site to https://astronil.github.io/petite-abbys-bakery/ through `.github/workflows/deploy.yml`. For a custom domain, set `base` in `vite.config.js` to `/`.

## Replace before launch

- `src/data/site.js`: address, phone, email, hours, Instagram and Facebook links, customer reviews
- `src/data/products.js`: menu, descriptions, sizes and prices (currently sample USD prices)
- `src/pages/About.jsx`: the story, the baker's name, introduction, quote and portrait
- `public/images`: the photos, listed in PHOTO-CREDITS.md
- `index.html`: remove the `noindex` line so search engines can list the site

The order form is a demo. Nothing is sent. The place to connect a real one is `submit` in `src/components/Checkout.jsx`.
