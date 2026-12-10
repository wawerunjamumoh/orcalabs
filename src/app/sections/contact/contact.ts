import { Component, inject, signal } from '@angular/core';
import { environment } from '../../../environments/environment';
import { Analytics } from '../../core/analytics';

type SubmitState = 'idle' | 'sending' | 'success' | 'error';

type FieldErrors = Partial<Record<'name' | 'email' | 'solution' | 'message' | 'phone', string>>;

type Step = {
  no: string;
  title: string;
  detail: string;
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

@Component({
  selector: 'app-contact',
  templateUrl: './contact.html',
})
export class Contact {
  private readonly analytics = inject(Analytics);

  protected readonly state = signal<SubmitState>('idle');
  protected readonly errors = signal<FieldErrors>({});
  protected readonly errorMessage = signal('');
  protected readonly email = environment.contactEmail;
  protected readonly whatsappHref =
    `https://wa.me/${environment.whatsappNumber}?text=` +
    encodeURIComponent(environment.whatsappMessage);

  private formStarted = false;

  // Qualification fields. The values are shown to visitors, so they have to
  // read well on their own — they land in the spreadsheet and the alert email.
  protected readonly solutions = [
    'Business website',
    'Custom business system',
    'Process automation',
    'Software maintenance',
    'Other',
  ];

  protected readonly budgets = [
    'Under KES 25,000',
    'KES 25,000 – 75,000',
    'KES 75,000 – 150,000',
    'Over KES 150,000',
    'Not sure yet',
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

  protected fieldError(field: keyof FieldErrors): string {
    return this.errors()[field] ?? '';
  }

  /** Count the first interaction with the form, once, as a conversion signal. */
  protected onFormStart(): void {
    if (this.formStarted) {
      return;
    }
    this.formStarted = true;
    this.analytics.track('inquiry-start');
  }

  protected trackEmail(): void {
    this.analytics.track('email-click');
  }

  protected trackWhatsapp(): void {
    this.analytics.track('whatsapp-click');
  }

  protected async onSubmit(event: Event): Promise<void> {
    event.preventDefault();
    if (this.state() === 'sending') {
      return;
    }

    const form = event.target as HTMLFormElement;
    const data = new FormData(form);
    const read = (key: string) => String(data.get(key) ?? '').trim();

    const payload = {
      name: read('name'),
      organisation: read('organisation'),
      email: read('email'),
      phone: read('phone'),
      solution: read('solution'),
      budget: read('budget'),
      message: read('message'),
      // Honeypot: hidden from people, filled in by simple bots.
      website: read('website'),
    };

    // Bots that manage to submit the hidden field get a quiet success and
    // nothing is sent anywhere.
    if (payload.website) {
      form.reset();
      this.state.set('success');
      return;
    }

    const errors = this.validate(payload);
    this.errors.set(errors);
    const firstError = Object.keys(errors)[0];
    if (firstError) {
      this.state.set('idle');
      this.errorMessage.set('');
      (form.querySelector(`#${firstError}`) as HTMLElement | null)?.focus();
      return;
    }

    if (!environment.contactFormEndpoint) {
      this.errorMessage.set('The contact form isn’t connected yet — please email us instead.');
      this.state.set('error');
      return;
    }

    this.state.set('sending');
    this.errorMessage.set('');

    try {
      const response = await fetch(environment.contactFormEndpoint, {
        method: 'POST',
        // No Content-Type on purpose: a string body is sent as text/plain,
        // which is a "simple" request. Apps Script cannot answer the CORS
        // preflight that an application/json header would trigger.
        body: JSON.stringify(payload),
      });

      const result = (await response.json()) as { ok?: boolean; error?: string };
      if (!response.ok || !result.ok) {
        throw new Error(result.error || 'The endpoint rejected the message.');
      }

      form.reset();
      this.errors.set({});
      this.state.set('success');
      this.analytics.track('contact-submit');
    } catch (error) {
      console.error('Contact form submission failed:', error);
      this.errorMessage.set('Sorry, that didn’t send. Please try again or email us directly.');
      this.analytics.track('contact-error');
      this.state.set('error');
    }
  }

  private validate(payload: {
    name: string;
    email: string;
    phone: string;
    solution: string;
    message: string;
  }): FieldErrors {
    const errors: FieldErrors = {};

    if (payload.name.length < 2) {
      errors.name = 'Please tell us your name.';
    }
    if (!EMAIL_PATTERN.test(payload.email)) {
      errors.email = 'Enter an email address we can reply to.';
    }
    if (!payload.solution) {
      errors.solution = 'Choose the closest option — “Other” is fine.';
    }
    if (payload.message.length < 10) {
      errors.message = 'A sentence or two about the problem is enough (at least 10 characters).';
    }
    // Phone is optional; if given it should look like a phone number.
    if (payload.phone && !/^[+()\d\s-]{7,20}$/.test(payload.phone)) {
      errors.phone = 'Use digits, spaces, + or brackets only.';
    }

    return errors;
  }
}
