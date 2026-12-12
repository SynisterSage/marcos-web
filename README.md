# Marcos A. DeJesus

Fine art portfolio built with Vite, React, and TypeScript for deployment on Vercel.

## Commands

- `npm install`
- `npm run dev`
- `npm run images` regenerates responsive WebP images from originals in `projects/`.
- `npm run build` creates the client bundle and pre-rendered HTML for every artwork route in `dist/`.
- `npm run preview` serves the built site.

Original photographs live in `projects/` and are not shipped. Web variants live in `public/art/`. See `ARTWORK_INVENTORY.md` for confirmed versus pending metadata and `DESIGN.md` for the visual system.

## Content editor

The separate Sanity Studio is deployed at [marcos-port.sanity.studio](https://marcos-port.sanity.studio/). It is a standalone editor; the portfolio remains on Vite/Vercel and reads published content from Sanity in the browser. The Studio schema defines Projects (image, title, medium, year, materials, dimensions, description, homepage feature, and order) and an About page. New artwork detail links use the Vercel rewrites in `vercel.json`.

The Sanity project ID is `seqsbm4f` and the dataset is `production`. The original 28 artwork entries and image files have been uploaded to the dataset. The browser fetches published projects and About content from the public dataset; the hardcoded artwork array remains as a fallback when the Sanity query is unavailable. New projects and edits appear on the site without a Vercel rebuild.

The complete artist bio, ceramic images, artwork dates, and domain-dependent SEO fields require confirmation before launch. Contact uses the email and Instagram handle supplied by Lex.
