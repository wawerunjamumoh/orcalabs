import { Component } from '@angular/core';

type Project = {
  no: string;
  title: string;
  sector: string;
  summary: string;
  tags: string[];
  image: string;
  color: string;
  /** Real case-study URL. When present the card links to it. */
  caseStudy?: string;
};

@Component({
  selector: 'app-projects',
  templateUrl: './projects.html',
})
export class Projects {
  // Placeholder builds: replace these entries with real client work. Each card
  // takes a sector, a short problem-and-outcome summary, and an optional
  // `caseStudy` link once the write-up exists.
  protected readonly projects: Project[] = [
    {
      no: '01',
      title: 'Everyday Goods',
      sector: 'Retail · E-commerce platform',
      summary:
        'A catalogue scattered across spreadsheets and DMs, with no way to sell online. We built a storefront around fast checkout and clear product storytelling, with room to grow.',
      tags: ['React', 'NestJS', 'Redis'],
      image:
        'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1100&q=85',
      color: '#eaf2f3',
    },
    {
      no: '02',
      title: 'Neo Kazi Services',
      sector: 'Property · Marketplace platform',
      summary:
        'Buyers and renters were chasing listings through word of mouth. We built a verified property marketplace with neighbourhood and budget search, an agent portal for managing listings, and transparent pricing — now live.',
      tags: ['Angular', 'TypeScript', 'REST APIs'],
      image:
        'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1100&q=85',
      color: '#f2eee5',
      caseStudy: 'https://neokazi-frontend.vercel.app',
    },
  ];
}
