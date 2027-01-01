# Ankan Banerjee’s portfolio

Run `npm ci` with Node 24, then `npm run dev` for the development server. Use `npm run build` to type-check and create the static site in `dist/`. Run `npm run preview` to serve the build locally.

Run `npm test` for a production build and a headless browser check. The check uses installed Chrome by default. Set `BROWSER_CHANNEL` to `msedge` to use Microsoft Edge.

## Updating the portfolio

- Edit projects, links, skills and contact information in `src/data.ts`.
- Update availability, internship and education in `src/main.tsx`.
- Edit project diagrams and the simulated routing example in `src/Projects.tsx`. The example runs locally without API keys or live inference.
- The 3D illustration is drawn in `src/scene.ts`. Anime.js drives its timing and Motion for React (Framer Motion) drives pointer interaction.
- Theme colors in `src/style.css` follow the [Vercel design palette](https://vercel.com/design.md).

Only publish the contents of `dist/`. The original résumé in `public/` includes a phone number. Replace it with a redacted version before building if you prefer to keep that number private.
