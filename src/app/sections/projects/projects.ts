import { Component } from '@angular/core';

type Project = {
  no: string;
  title: string;
  type: string;
  description: string;
  tags: string[];
  image: string;
  color: string;
};

@Component({
  selector: 'app-projects',
  templateUrl: './projects.html',
})
export class Projects {
  protected readonly projects: Project[] = [
    {
      no: '01',
      title: 'Everyday Goods',
      type: 'E-commerce · Digital storefront',
      description:
        'A streamlined shopping experience that makes discovering and buying feel effortless. Built for fast checkout, clear product storytelling, and room to grow.',
      tags: ['React', 'NestJS', 'Redis'],
      image:
        'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1100&q=85',
      color: '#eaf2f3',
    },
    {
      no: '02',
      title: 'Haven Homes',
      type: 'Property · Listing platform',
      description:
        'A thoughtful property discovery platform connecting people with places that feel like home. Rich listings and simple search bring the right details into focus.',
      tags: ['Angular', 'Django', 'PostgreSQL'],
      image:
        'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1100&q=85',
      color: '#f2eee5',
    },
    {
      no: '03',
      title: 'Civic Compass',
      type: 'Civic tech · Education',
      description:
        'An approachable learning space that helps communities understand civic life and take part with confidence. Clear, accessible content turns complex topics into useful knowledge.',
      tags: ['React', 'NestJS', 'Docker'],
      image:
        'https://images.unsplash.com/photo-1529390079861-591de354faf5?auto=format&fit=crop&w=1100&q=85',
      color: '#e7eef3',
    },
  ];
}
