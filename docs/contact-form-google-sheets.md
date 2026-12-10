# Contact form → Google Sheets

The contact form posts each submission to a Google Apps Script web app, which
appends a row to a Google Sheet and emails a notification. No server or
third-party service is needed.

## 1. Create the spreadsheet

Create (or open) a Google Sheet. The script will create a `Responses` tab with
the headers
`Timestamp | Name | Email | Message | Service | Budget | Timeline | Organisation | Phone`
on the first submission.

New columns are always appended at the end so rows written by an older
deployment stay readable. `Service` now holds the type of solution chosen in
the form, `Timeline` is retained for older rows and left empty on new ones, and
`Organisation` and `Phone` are optional. The script extends the header row in
place on the next submission without touching the data below it.

## 2. Add the script

1. In the sheet, open **Extensions → Apps Script**.
2. Replace the contents of `Code.gs` with [`google-apps-script/Code.gs`](../google-apps-script/Code.gs).
3. Save the project.

## 3. Deploy it as a web app

1. Click **Deploy → New deployment**.
2. Select type **Web app**.
3. Set **Execute as** to **Me**.
4. Set **Who has access** to **Anyone** (required for the browser to reach it).
5. Click **Deploy**, then authorize the script when Google asks.

Copy the **Web app URL** — it ends in `/exec`.

> After changing the script later, use **Deploy → Manage deployments → edit →
> New version**. The `/exec` URL keeps serving the version you deployed until
> you publish a new one.

## Notification email

`Code.gs` sends an alert to `NOTIFY_EMAIL` (set near the top) after each row is
saved, with the sender's address as `Reply-To`. Change that constant before
deploying if you want alerts somewhere else.

`MailApp` has a daily sending quota (100 emails/day on a consumer account), and
a failure to send is logged rather than reported to the visitor — the row is
already saved by then.

## 4. Point the site at it

Open `src/environments/environment.ts` and paste the URL:

```ts
export const environment = {
  contactFormEndpoint: 'https://script.google.com/macros/s/AKfycb.../exec',
};
```

Rebuild and deploy the site. Submit the form once; a new row should appear in
the sheet within a second or two, followed by an email.

> If you changed the script after the first deployment, open **Deploy → Manage
deployments**, edit the deployment, choose **New version**, and deploy. Adding
`MailApp` may also prompt you to authorize the new permission.

## How it works

- The form asks for a full name, an email address, the type of solution and a
  message. Organisation, phone and budget are optional, so the form stays short
  for a first enquiry. The solution select is required.
- Client-side validation runs before the request is sent; inline messages
  identify the field that needs attention.
- A hidden `website` field is a honeypot. If it is filled, the browser reports
  success and nothing is sent; `Code.gs` also discards any submission where the
  field is non-empty, in case a bot posts to the endpoint directly.
- The browser sends JSON with **no `Content-Type` header**, so the request is
  a plain `text/plain` "simple request". Apps Script web apps cannot answer the
  CORS preflight that `application/json` would trigger.
- Apps Script always responds with HTTP 200, so the site checks the JSON body
  (`{ ok: true }` or `{ ok: false, error: "..." }`) instead of the status code.
- Input is trimmed and length-limited in the script, and the email is validated
  before the row is written.
- If the endpoint is not configured, the form shows an error instead of
  pretending the message was sent.
