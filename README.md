# kishtiai-website

Marketing site for **Kisti AI**, the no-code AI agent builder for schools, coaching institutes, clinics and experts.
It is built from the OYB-WEBSITE template: Next.js static export, Tailwind 4, PagePilot CMS pages and FAB sign-in/workspace/tools flow.

## Develop

```bash
npm install --ignore-peer --force
npm run dev        # http://localhost:3000/en
npm run build      # static export to ./out (+ sitemap)
```

## Where things live

| What | Where |
| --- | --- |
| Homepage copy (all text) | `public/locales/en.json` → `home.*` |
| Homepage layout | `src/components/pages/HomePage.tsx`, mock visuals in `src/components/home/FeatureVisual.tsx` |
| Brand name, domain, tenant ids, booking link | `src/lib/constants.ts` |
| Colours and fonts | `src/app/globals.css` |
| Logo mark (cropped from the brand sheet) | `public/logo-mark.png`, `public/favicon.png`, `public/apple-touch-icon.png` |

CMS pages (privacy, terms and anything else) come from PagePilot tenant `6b18555fe672a80960afdddb`
and are prerendered at build time through `src/app/[...slug]/page.tsx`.
Pages published after the last deploy are loaded in the browser by `src/app/not-found.tsx` (exported as `404.html`),
which shows the 404 message only when PagePilot has no page for the URL. They are sent with HTTP status 404 until the
next deploy prerenders them, so redeploy when a page needs to be indexed by search engines.

## Before launch

- `LEAD_TENANT_ID` in `src/lib/constants.ts` still points at the OYB CRM tenant.
- Confirm `SITE_URL`, `SUPPORT_EMAIL` and `CALENDLY_URL` in `src/lib/constants.ts`, and `siteUrl` in `next-sitemap.config.js`.
- Set `GA_MEASUREMENT_ID` in `src/lib/analytics.ts` (analytics stays off while empty).
- Create the Firebase Hosting site `kishtiai-website` in `fab-builder-production` (see `.firebaserc`).
