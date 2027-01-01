# Ankan Banerjee’s portfolio

Run `npm ci` with Node 24, then `npm run dev` for the development server. Use `npm run build` to type-check and create the static site in `dist/`. Run `npm run preview` to serve the build locally.

Run `npm test` for a production build and a headless browser check. The check uses installed Chrome by default. Set `BROWSER_CHANNEL` to `msedge` to use Microsoft Edge.

## Updating the portfolio

- Edit projects, links, skills and contact information in `src/data.ts`.
- Update availability, internship and education in `src/main.tsx`.
- Project galleries, SVG diagrams and local demos live in `src/Gallery.tsx`, `src/Architecture.tsx` and `src/Simulations.tsx`. The Onekey routing animation lives in `src/Gateway.tsx`.
- Theme colors in `src/style.css` follow the [Vercel design palette](https://vercel.com/design.md).

Only publish the contents of `dist/`. The original résumé in `public/` includes a phone number. Replace it with a redacted version before building if you prefer to keep that number private.
