import { Component } from '@angular/core';

type Service = {
  no: string;
  title: string;
  description: string;
  includes: string[];
  clients: string;
  /** Published starting price, or a per-project note. A floor, not a quote. */
  fromPrice: string;
};

@Component({
  selector: 'app-services',
  templateUrl: './services.html',
})
export class Services {
  // TODO: confirm the three published starting prices before launch. They are
  // provisional KES figures. Mirrored in the JSON-LD offers in src/index.html
  // and in the maintenance answer in src/app/sections/faq/faq.ts — update all
  // three together. Automation has no published floor, so it reads as quoted.
  protected readonly services: Service[] = [
    {
      no: '01',
      title: 'Business websites',
      description:
        'A credible home on the web — corporate sites, landing pages and redesigns — built around the questions customers actually ask. The point is not to have a website: it is to turn visitors into enquiries you can follow up.',
      includes: ['Corporate sites', 'Landing pages', 'Redesigns', 'Website maintenance'],
      clients: 'SMEs, service firms, institutions',
      fromPrice: 'KES 25,000',
    },
    {
      no: '02',
      title: 'Custom business systems',
      description:
        'Daily operations in one place instead of five spreadsheets: customers, stock, bookings, invoicing and admin, shaped around the way your team already works. You end up with one record of the truth and a clearer view of the business.',
      includes: [
        'Management systems',
        'Customer records',
        'Inventory',
        'Admin platforms',
        'APIs & integrations',
      ],
      clients: 'Teams running on manual processes',
      fromPrice: 'KES 120,000',
    },
    {
      no: '03',
      title: 'Business process automation',
      description:
        'The repetitive work — re-typing data, chasing approvals, rebuilding the same weekly report — handled by software that does it the same way every time. We connect the tools you already use before suggesting you replace anything.',
      includes: [
        'Workflow automation',
        'Data processing',
        'System integrations',
        'Report automation',
      ],
      clients: 'Operations and admin teams',
      fromPrice: 'Quoted per project',
    },
    {
      no: '04',
      title: 'Software support & maintenance',
      description:
        'Care for software that is already running: bugs fixed, pages made faster, small features added and someone to call when something breaks. Useful whether we built the system or inherited it.',
      includes: ['Bug fixes', 'Performance work', 'Feature additions', 'Technical support'],
      clients: 'Businesses with live systems',
      fromPrice: 'KES 5,000 / month',
    },
  ];
}
