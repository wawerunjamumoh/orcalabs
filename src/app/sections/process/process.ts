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
      title: 'Discovery call',
      detail:
        'We talk through the problem, the people who will use the solution and what success looks like. No charge, no obligation and no pitch deck.',
      deliverable: 'A straight answer on whether we are the right fit.',
    },
    {
      no: '02',
      when: 'WEEK 1',
      title: 'Written scope',
      detail:
        'A fixed scope, timeline and price in writing — including what is deliberately left out. You approve it before any code is written.',
      deliverable: 'A quote you can hold us to.',
    },
    {
      no: '03',
      when: 'DURING THE BUILD',
      title: 'Weekly demos',
      detail:
        'We build in short cycles and show you working software every week on a live link. Feedback comes early, not after everything is finished.',
      deliverable: 'Progress you can click through.',
    },
    {
      no: '04',
      when: 'AT LAUNCH',
      title: 'Handover and support',
      detail:
        'We deploy, document and hand over the code, accounts and data in your name — then stay available for fixes and improvements.',
      deliverable: 'Full ownership, and a team that still answers.',
    },
  ];
}
