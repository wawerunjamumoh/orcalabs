import { Component, inject, signal } from '@angular/core';
import { environment } from '../../../environments/environment';
import { Analytics } from '../../core/analytics';

type SubmitState = 'idle' | 'sending' | 'success' | 'error';

type Step = {
  no: string;
  title: string;
  detail: string;
};

@Component({
  selector: 'app-contact',
  templateUrl: './contact.html',
})
export class Contact {
  private readonly analytics = inject(Analytics);

  protected readonly state = signal<SubmitState>('idle');
  protected readonly errorMessage = signal('');
  protected readonly whatsappHref =
    'https://wa.me/254715546179?text=Hi%20OrcaLabs%2C%20I%27d%20like%20to%20discuss%20a%20project.';

  // Qualification fields. The values are shown to visitors, so they have to
  // read well on their own — they land in the spreadsheet and the alert email.
  protected readonly services = [
    'Business website',
    'Landing page',
    'Web application / internal tool',
    'Backend or API work',
    'Maintenance or fixes on an existing site',
    'Not sure yet',
  ];

  protected readonly budgets = [
    'Under KES 25,000',
    'KES 25,000 – 75,000',
    'KES 75,000 – 150,000',
    'Over KES 150,000',
    'Not sure yet',
  ];

  protected readonly timelines = [
    'As soon as possible',
    'Within a month',
    'In 1–3 months',
    'Just exploring',
  ];

  protected readonly steps: Step[] = [
    {
      no: '01',
      title: 'You send a note',
      detail: 'Tell us what you’re building or what’s slowing you down. A few sentences is enough.',
    },
    {
      no: '02',
      title: 'We talk it through',
      detail:
        'Within one business day we reply with questions or a time for a short, free call — whichever suits you.',
    },
    {
      no: '03',
      title: 'You get a written plan',
      detail:
        'Scope, timeline and price in plain language before anything starts. No obligation, no surprise invoices.',
    },
  ];

  protected async onSubmit(event: Event): Promise<void> {
    event.preventDefault();
    if (this.state() === 'sending') {
      return;
    }

    const form = event.target as HTMLFormElement;

    if (!environment.contactFormEndpoint) {
      this.errorMessage.set(
        'The contact form isn’t connected yet — please email us instead.',
      );
      this.state.set('error');
      return;
    }

    const data = new FormData(form);
    this.state.set('sending');
    this.errorMessage.set('');

    try {
      const response = await fetch(environment.contactFormEndpoint, {
        method: 'POST',
        // No Content-Type on purpose: a string body is sent as text/plain,
        // which is a "simple" request. Apps Script cannot answer the CORS
        // preflight that an application/json header would trigger.
        body: JSON.stringify({
          name: String(data.get('name') ?? ''),
          email: String(data.get('email') ?? ''),
          service: String(data.get('service') ?? ''),
          budget: String(data.get('budget') ?? ''),
          timeline: String(data.get('timeline') ?? ''),
          message: String(data.get('message') ?? ''),
        }),
      });

      const result = (await response.json()) as { ok?: boolean; error?: string };
      if (!response.ok || !result.ok) {
        throw new Error(result.error || 'The endpoint rejected the message.');
      }

      form.reset();
      this.state.set('success');
      this.analytics.track('contact-submit');
    } catch (error) {
      console.error('Contact form submission failed:', error);
      this.errorMessage.set('Sorry, that didn’t send. Please try again or email us directly.');
      this.analytics.track('contact-error');
      this.state.set('error');
    }
  }
}
