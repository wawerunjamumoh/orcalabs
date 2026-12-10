import { Component } from '@angular/core';

type PrivacyItem = {
  title: string;
  body: string;
};

@Component({
  selector: 'app-privacy',
  templateUrl: './privacy.html',
})
export class Privacy {
  protected readonly items: PrivacyItem[] = [
    {
      title: 'What we collect',
      body: 'From the contact form: your name, email address, the type of solution you need and your message. Your organisation, phone number and budget range are optional and only stored if you provide them. Separately, we count visits with a cookieless analytics tool, so we see pages and referrers — never a profile of you.',
    },
    {
      title: 'Why we collect it',
      body: 'To reply to you, quote the work and keep a record of what was agreed. Your details are not added to a mailing list, sold, or used for advertising.',
    },
    {
      title: 'Where it is stored',
      body: 'Form submissions go to a private Google Sheet and trigger a notification email to OrcaLabs. Our host, Vercel, keeps standard server logs, including IP addresses, for security and abuse prevention. Analytics data sits with Umami Cloud and is aggregated.',
    },
    {
      title: 'How long we keep it',
      body: 'Enquiries are kept for up to 24 months so an old conversation can be picked up, then deleted. Your light or dark theme choice stays in your own browser and is never sent to us.',
    },
    {
      title: 'Your choices',
      body: 'Email orcalabs@yahoo.com to ask for a copy of what we hold about you, to correct it, or to have it deleted. We respond within 30 days.',
    },
  ];

  protected readonly email = 'orcalabs@yahoo.com';
}
