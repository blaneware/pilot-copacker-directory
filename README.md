# Pilot Run

Public directory of US co-packers, co-manufacturers, and food innovation centers that publish small-batch, pilot-run, or startup-friendly production.

## Run locally

```bash
npm install
npm run validate:data
env -u DATABASE_URL npm run dev
```

The dev server listens on [http://localhost:43147](http://localhost:43147).

## Data

Listings live in `data/facilities.json`. Site copy and the Shopify module live in `data/site.json`.

To add or update a facility:

1. Confirm the company on its own public pages.
2. Record only minimums and certifications those pages support.
3. If a unit minimum is not published, set `moq.display` to `Contact for MOQ` and leave `unitMinimum` null.
4. Set `lastVerified` to the review date.
5. Run `npm run validate:data`.

A nightly job can replace `data/facilities.json` and rebuild. Do not invent companies or MOQ numbers.

## Shopify module

Set `shopify.url` in `data/site.json` to the affiliate URL. The public disclosure is already written for visitors; update it if the link changes.

## Forms

`List your facility` and `Request a pilot-run intro` post to `/api/inquiries`. Locally, submissions are stored in PGlite under `.pglite/`. The published app uses Postgres when `DATABASE_URL` is set.

## Scripts

- `npm run dev` — local server
- `npm run build` — production build and database migrations
- `npm run validate:data` — check the facility file
- `npm run lint` — lint
