import { Component, signal } from '@angular/core';
import { environment } from '../../../environments/environment';

type SubmitState = 'idle' | 'sending' | 'success' | 'error';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.html',
})
export class Contact {
  protected readonly state = signal<SubmitState>('idle');
  protected readonly errorMessage = signal('');

  protected async onSubmit(event: Event): Promise<void> {
    event.preventDefault();
    if (this.state() === 'sending') {
      return;
    }

    const form = event.target as HTMLFormElement;

    if (!environment.contactFormEndpoint) {
      this.errorMessage.set('The contact form isn’t connected yet — please email me instead.');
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
          message: String(data.get('message') ?? ''),
        }),
      });

      const result = (await response.json()) as { ok?: boolean; error?: string };
      if (!response.ok || !result.ok) {
        throw new Error(result.error || 'The endpoint rejected the message.');
      }

      form.reset();
      this.state.set('success');
    } catch (error) {
      console.error('Contact form submission failed:', error);
      this.errorMessage.set('Sorry, that didn’t send. Please try again or email me directly.');
      this.state.set('error');
    }
  }
}
