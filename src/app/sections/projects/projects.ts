import { Component, inject } from '@angular/core';
import { Analytics } from '../../core/analytics';

type Project = {
  no: string;
  name: string;
  sector: string;
  /** Deliberately explicit: prototype work is never presented as commercial delivery. */
  status: 'Live' | 'Prototype';
  problem: string;
  users: string;
  features: string[];
  tech: string[];
  statusNote: string;
  link?: string;
  linkLabel?: string;
};

@Component({
  selector: 'app-projects',
  templateUrl: './projects.html',
})
export class Projects {
  private readonly analytics = inject(Analytics);

  protected trackDemo(): void {
    this.analytics.track('project-demo-open');
  }

  // Two case studies rather than a wall of cards. Keep status labels honest —
  // no customer names, screenshots or results are claimed beyond what exists.
  protected readonly projects: Project[] = [
    {
      no: '01',
      name: 'Neo Kazi Services',
      sector: 'Property · Marketplace platform',
      status: 'Live',
      problem:
        'Buyers and renters were finding property through word of mouth and screenshots on chat. Listings were inconsistent, prices were unclear, and agents had no single place to keep them current.',
      users:
        'Renters and buyers searching by neighbourhood and budget; agents and property managers publishing listings.',
      features: [
        'Verified listings with neighbourhood and budget search',
        'Agent portal for creating and updating listings',
        'Transparent pricing on every property',
        'Responsive front end backed by REST APIs',
      ],
      tech: ['Angular', 'TypeScript', 'REST APIs'],
      statusNote: 'Commercially deployed and reachable at the link below.',
      link: 'https://neokazi-frontend.vercel.app',
      linkLabel: 'Visit the live site',
    },
    {
      no: '02',
      name: 'Everyday Goods',
      sector: 'Retail · Online storefront',
      status: 'Prototype',
      problem:
        'A small retail catalogue lived in spreadsheets and direct messages, so there was no reliable way to sell online or keep stock counts honest.',
      users: 'The shop owner managing products and orders; customers buying from a phone.',
      features: [
        'Product catalogue with clear spec and pricing pages',
        'Cart and fast checkout written for mobile connections',
        'Lightweight admin for products, stock and orders',
        'Caching on repeated catalogue reads',
      ],
      tech: ['React', 'NestJS', 'Redis'],
      statusNote:
        'Prototype built to test the approach. Not a commercial deployment, and no client is claimed.',
    },
  ];
}
