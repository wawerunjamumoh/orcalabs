import { Component } from '@angular/core';

type Service = {
  no: string;
  title: string;
  description: string;
  clients: string;
  /** Published starting price. A floor, not a quote — the written scope sets the final figure. */
  fromPrice: string;
};

@Component({
  selector: 'app-services',
  templateUrl: './services.html',
})
export class Services {
  // TODO: confirm these five starting prices before launch. They are provisional
  // KES figures. Mirrored in the JSON-LD offers in src/index.html and in the
  // maintenance answer in src/app/sections/faq/faq.ts — update all three together.
  protected readonly services: Service[] = [
    {
      no: '01',
      title: 'Business websites',
      description:
        'A credible home on the web for your company, with the pages customers actually look for — what you do, who you serve, and how to reach you.',
      clients: 'SMEs, shops, professional firms',
      fromPrice: 'KES 25,000',
    },
    {
      no: '02',
      title: 'Landing pages',
      description:
        'A single focused page built around one offer or campaign, shaped so visitors understand the value quickly and get in touch.',
      clients: 'Startups, marketers, campaigns',
      fromPrice: 'KES 15,000',
    },
    {
      no: '03',
      title: 'Web application development',
      description:
        'Custom business platforms and internal tools that replace spreadsheets, paper trails and manual busywork — designed around the way your team already works.',
      clients: 'Teams running on manual processes',
      fromPrice: 'KES 120,000',
    },
    {
      no: '04',
      title: 'Backend & API development',
      description:
        'APIs, integrations and server-side foundations other products can build on, documented clearly and built to keep working under load.',
      clients: 'Software companies, product teams',
      fromPrice: 'KES 80,000',
    },
    {
      no: '05',
      title: 'Website maintenance',
      description:
        'Ongoing care for a site you already have — updates, fixes, speed and security — so it keeps serving your business long after launch.',
      clients: 'Businesses with an existing site',
      fromPrice: 'KES 5,000 / month',
    },
  ];
}
