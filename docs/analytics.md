# Visit analytics (Umami Cloud)

The site counts visits with [Umami Cloud](https://cloud.umami.is): no cookies,
no fingerprinting, no consent banner. Visitors are counted from a rotating
hash that is thrown away every month, so the numbers are a trend, not a list of
people.

## Why Umami

- The Hobby plan is free: 1 website, 100K events a month, 6 months of history.
- No cookies or `localStorage`, so the site needs no cookie banner.
- One small script, loaded only on the production host.

If the site outgrows the free plan, the same script works with a self-hosted
Umami instance — change the `src` in `src/app/core/analytics.ts`.

## Turn it on

1. Sign up at <https://cloud.umami.is/signup> and pick a data region.
2. Add the website `orcalabs-delta.vercel.app`.
3. Copy the website id from **Settings → Websites**.
4. Paste it into `src/environments/environment.ts`:

   ```ts
   export const environment = {
     analyticsWebsiteId: '94db1cb1-74f4-4a40-ad6c-962362670409',
     contactFormEndpoint: '…/exec',
   };
   ```

5. Rebuild and deploy. Open the site once; the first pageview appears in the
   Umami dashboard within a minute.

Leaving `analyticsWebsiteId` empty disables analytics completely: the script is
never injected, and `Analytics.track()` is a no-op.

## What is tracked

- Pageviews, automatically (`data-domains` keeps localhost and preview URLs out).
- `inquiry-start` — the hero CTA was clicked, or the visitor first focused a
  contact form field. Counted at most once per component.
- `contact-submit` — the form posted successfully.
- `contact-error` — the post failed and the visitor was shown the fallback.
- `whatsapp-click` — a WhatsApp link (floating button or footer) was opened.
- `email-click` — an email link was opened.
- `project-demo-open` — a live project link was opened.

No personal data is attached to any event — only the event name.

Add more with `inject(Analytics).track('name')` in a component.

## Privacy

The site's privacy notice (`#privacy`, in
`src/app/sections/privacy/`) says visits are counted without cookies and that
data is aggregated. If you change providers or add event data that identifies
people, update that notice and check the privacy policy on your Umami account.
