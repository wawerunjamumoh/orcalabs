import { Component } from '@angular/core';

type TimelineItem = {
  period: string;
  role: string;
  company: string;
  detail: string;
};

@Component({
  selector: 'app-about',
  templateUrl: './about.html',
})
export class About {
  protected readonly timeline: TimelineItem[] = [
    {
      period: 'JUNE — SEPTEMBER 2026',
      role: 'Frontend Developer Intern',
      company: 'Dawit Insurance',
      detail:
        'Building clear, dependable digital experiences that make insurance services easier to access.',
    },
    {
      period: 'Project collaboration',
      role: 'Full-Stack Developer',
      company: 'E-commerce projects',
      detail:
        'Partnering with teams to shape and deliver practical online commerce experiences from interface to API.',
    },
    {
      period: '2022 — 2023',
      role: 'Developer in practice',
      company: 'Independent & collaborative work',
      detail:
        'Growing a full-stack toolkit through hands-on projects, curiosity, and a focus on real business needs.',
    },
  ];
}
