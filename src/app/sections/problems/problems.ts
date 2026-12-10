import { Component } from '@angular/core';

type Problem = {
  no: string;
  title: string;
  detail: string;
  instead: string;
};

@Component({
  selector: 'app-problems',
  templateUrl: './problems.html',
})
export class Problems {
  protected readonly problems: Problem[] = [
    {
      no: '01',
      title: 'Repetitive manual processes',
      detail:
        'The same customer details are typed into a notebook, a spreadsheet and a chat, then checked by hand at the end of the week.',
      instead: 'Workflows that record it once',
    },
    {
      no: '02',
      title: 'Disconnected business tools',
      detail:
        'Sales, stock, invoicing and customer records each live in their own file, and none of them agree with the others.',
      instead: 'One system, one source of truth',
    },
    {
      no: '03',
      title: 'Poor operational visibility',
      detail:
        'You find out how the month went after it has ended, when it is too late to act on what the numbers are saying.',
      instead: 'Reporting you can act on weekly',
    },
    {
      no: '04',
      title: 'Outdated websites',
      detail:
        'The site still loads, but it is slow on a phone, hard to update and no longer brings in the enquiries it once did.',
      instead: 'A site that earns its keep',
    },
  ];

  protected readonly audiences = [
    'Small and medium-sized businesses',
    'Educational institutions',
    'Service-based businesses',
    'Organisations running on manual admin',
  ];
}
