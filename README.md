# Consultancy website

Next.js, hosted on Vercel, images on Cloudflare Images.

```bash
npm install
cp .env.example .env.local   # fill in as needed
npm run dev
```

## Where things are
- Text and lists: `src/content/`
- Colour tokens and type scale: `src/app/globals.css`. Keep `accent` for primary buttons, the active menu item and key figures
- Fonts (Plus Jakarta Sans for headings, Inter for the rest): `src/app/layout.tsx`
- Add `tabular-nums` to any new statistic or price that is not in a table or `<dl>`
- Enquiry delivery: `src/app/actions.ts`

## Looks
The theme is green: change the `--color-accent*` and `--color-brand-*` tokens in `globals.css`. Small effects are in `experiments.css`.

## Images
Placeholder photos come from Unsplash and are listed in `src/content/images.ts`.
Upload to Cloudflare Images, turn on flexible variants, set `NEXT_PUBLIC_CF_IMAGES_HASH`,
then use `<Photo src="cf:IMAGE_ID" alt="..." />`.

## Before launch
- Replace placeholder text and add photos.
- Set the variables in `.env.example` in Vercel, including `LEAD_WEBHOOK_URL`.
- Add rate limiting or Cloudflare Turnstile to the enquiry form.
- Add a privacy notice, since the form collects personal details.
- Set `NEXT_PUBLIC_ALLOW_INDEXING=true`.
