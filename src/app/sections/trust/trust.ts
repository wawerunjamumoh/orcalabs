import { Component } from '@angular/core';

type Commitment = {
  title: string;
  detail: string;
};

type Quote = {
  quote: string;
  name: string;
  role: string;
};

@Component({
  selector: 'app-trust',
  templateUrl: './trust.html',
})
export class Trust {
  protected readonly commitments: Commitment[] = [
    {
      title: 'Scope before code',
      detail:
        'What is included, what it costs and when it ships — written down and agreed before any work starts.',
    },
    {
      title: 'One accountable team',
      detail:
        'The people who scope your project are the people who design, build and support it.',
    },
    {
      title: 'You own everything',
      detail: 'The code, the accounts and the data are yours, with a documented handover. No lock-in.',
    },
    {
      title: 'Support after launch',
      detail: 'We stay on for fixes and improvements, so launch is a milestone, not a goodbye.',
    },
  ];

  // Placeholder for client quotes: fill this list and the quotes block renders
  // automatically. Each entry is { quote, name, role }.
  protected readonly quotes: Quote[] = [];
}
