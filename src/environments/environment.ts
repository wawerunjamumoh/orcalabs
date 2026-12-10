/**
 * Public runtime configuration.
 *
 * contactEmail / whatsappNumber: the studio's real contact details. Everything
 * on the site (footer, contact section, floating button) reads from here, so a
 * number or address only needs changing once. whatsappNumber is the wa.me format:
 * country code first, no plus sign and no spaces.
 *
 * contactFormEndpoint: the deployed Google Apps Script web app URL (ends in
 * `/exec`). See docs/contact-form-google-sheets.md for the deployment steps.
 *
 * analyticsWebsiteId: the website id from Umami Cloud (Settings → Websites).
 * Leave it empty to disable analytics entirely — see docs/analytics.md.
 */
export const environment = {
  contactEmail: 'orcalabs@yahoo.com',
  whatsappNumber: '254715546179',
  whatsappMessage: 'Hi OrcaLabs, I would like to discuss a project.',
  analyticsWebsiteId: '',
  contactFormEndpoint:
    'https://script.google.com/macros/s/AKfycbwilzzuMAq6bHuj2HFBXqrrm5kvtuqcle3fcKWqoGjlUmU9_vWUlDsgAiiiCtX5x4f3Lw/exec',
};
