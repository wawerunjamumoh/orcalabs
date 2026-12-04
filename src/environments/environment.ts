/**
 * Public runtime configuration.
 *
 * contactFormEndpoint: the deployed Google Apps Script web app URL (ends in
 * `/exec`). See docs/contact-form-google-sheets.md for the deployment steps.
 *
 * analyticsWebsiteId: the website id from Umami Cloud (Settings → Websites).
 * Leave it empty to disable analytics entirely — see docs/analytics.md.
 */
export const environment = {
  analyticsWebsiteId: '',
  contactFormEndpoint:
    'https://script.google.com/macros/s/AKfycbwilzzuMAq6bHuj2HFBXqrrm5kvtuqcle3fcKWqoGjlUmU9_vWUlDsgAiiiCtX5x4f3Lw/exec',
};
