import { Component } from '@angular/core';

type Step = {
  no: string;
  when: string;
  title: string;
  detail: string;
  deliverable: string;
};

@Component({
  selector: 'app-process',
  templateUrl: './process.html',
})
export class Process {
  protected readonly steps: Step[] = [
    {
      no: '01',
      when: 'DAY 0',
      title: 'Discovery',
      detail:
        'A free call or meeting about the problem: who is affected, what the current process costs you in time, and what a good outcome would look like. No charge, no obligation and no pitch deck.',
      deliverable: 'A straight answer on whether we are the right fit.',
    },
    {
      no: '02',
      when: 'WEEK 1',
      title: 'Proposal',
      detail:
        'A fixed scope, timeline and price in writing — including what is deliberately left out. You approve it, question it or walk away before any code is written.',
      deliverable: 'A quote you can hold us to.',
    },
    {
      no: '03',
      when: 'DURING THE BUILD',
      title: 'Design and development',
      detail:
        'We build in short cycles and show you working software on a live link every week. Feedback comes early, while it is still cheap to act on.',
      deliverable: 'Progress you can click through.',
    },
    {
      no: '04',
      when: 'AT LAUNCH',
      title: 'Deployment',
      detail:
        'We deploy to your hosting, move any existing data across, test the real thing and hand over the code, accounts and documentation in your name.',
      deliverable: 'A launch that holds up under real use.',
    },
    {
      no: '05',
      when: 'AFTER LAUNCH',
      title: 'Support',
      detail:
        'The first 30 days of fixes are included. After that, optional monthly maintenance covers updates, backups, security and small changes — or we simply hand over and step back.',
      deliverable: 'A team that still answers.',
    },
  ];
}
