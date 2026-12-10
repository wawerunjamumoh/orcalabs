import { TestBed } from '@angular/core/testing';
import { environment } from '../../../environments/environment';
import { Contact } from './contact';

describe('Contact', () => {
  const originalEndpoint = environment.contactFormEndpoint;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Contact],
    }).compileComponents();
  });

  afterEach(() => {
    environment.contactFormEndpoint = originalEndpoint;
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  function fill(el: HTMLElement): void {
    (el.querySelector('#name') as HTMLInputElement).value = 'Ada Lovelace';
    (el.querySelector('#organisation') as HTMLInputElement).value = 'Analytical Engines';
    (el.querySelector('#email') as HTMLInputElement).value = 'ada@example.com';
    (el.querySelector('#phone') as HTMLInputElement).value = '+254 700 000000';
    (el.querySelector('#solution') as HTMLSelectElement).value = 'Custom business system';
    (el.querySelector('#budget') as HTMLSelectElement).value = 'KES 75,000 – 150,000';
    (el.querySelector('#message') as HTMLTextAreaElement).value =
      'We track orders in three spreadsheets.';
  }

  function submit(el: HTMLElement): void {
    el.querySelector('form')!.dispatchEvent(
      new Event('submit', { bubbles: true, cancelable: true }),
    );
  }

  function fillAndSubmit(el: HTMLElement): void {
    fill(el);
    submit(el);
  }

  it('posts the form values and confirms success', async () => {
    environment.contactFormEndpoint = 'https://script.google.com/macros/s/test/exec';
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ ok: true }),
    });
    vi.stubGlobal('fetch', fetchMock);

    const fixture = TestBed.createComponent(Contact);
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;
    fillAndSubmit(el);

    await vi.waitFor(() => {
      expect(el.querySelector('.form-note')?.textContent).toContain('Message received');
    });

    expect(fetchMock).toHaveBeenCalledWith(environment.contactFormEndpoint, {
      method: 'POST',
      body: JSON.stringify({
        name: 'Ada Lovelace',
        organisation: 'Analytical Engines',
        email: 'ada@example.com',
        phone: '+254 700 000000',
        solution: 'Custom business system',
        budget: 'KES 75,000 – 150,000',
        message: 'We track orders in three spreadsheets.',
        website: '',
      }),
    });
    expect(el.querySelector('.form-note')?.classList).toContain('form-note--success');
    expect((el.querySelector('#name') as HTMLInputElement).value).toBe('');
  });

  it('shows field errors instead of sending an incomplete form', async () => {
    environment.contactFormEndpoint = 'https://script.google.com/macros/s/test/exec';
    const fetchMock = vi.fn();
    vi.stubGlobal('fetch', fetchMock);

    const fixture = TestBed.createComponent(Contact);
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;

    el.querySelector('form')!.dispatchEvent(
      new Event('submit', { bubbles: true, cancelable: true }),
    );
    fixture.detectChanges();

    expect(el.querySelectorAll('.field-error').length).toBeGreaterThan(0);
    expect(fetchMock).not.toHaveBeenCalled();
    expect((el.querySelector('#name') as HTMLInputElement).getAttribute('aria-invalid')).toBe(
      'true',
    );
  });

  it('silently accepts a submission when the honeypot is filled', async () => {
    environment.contactFormEndpoint = 'https://script.google.com/macros/s/test/exec';
    const fetchMock = vi.fn();
    vi.stubGlobal('fetch', fetchMock);

    const fixture = TestBed.createComponent(Contact);
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;
    fill(el);
    (el.querySelector('#website') as HTMLInputElement).value = 'https://spam.example';
    submit(el);

    await vi.waitFor(() => {
      expect(el.querySelector('.form-note--success')).not.toBeNull();
    });
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('shows the endpoint error when the script rejects the message', async () => {
    environment.contactFormEndpoint = 'https://script.google.com/macros/s/test/exec';
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({ ok: false, error: 'Name, email and message are required.' }),
      }),
    );
    vi.spyOn(console, 'error').mockImplementation(() => undefined);

    const fixture = TestBed.createComponent(Contact);
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;
    fillAndSubmit(el);

    await vi.waitFor(() => {
      expect(el.querySelector('.form-note--error')?.textContent).toContain('Sorry');
    });
    expect((el.querySelector('#name') as HTMLInputElement).value).toBe('Ada Lovelace');
  });

  it('does not send when no endpoint is configured', async () => {
    environment.contactFormEndpoint = '';
    const fetchMock = vi.fn();
    vi.stubGlobal('fetch', fetchMock);

    const fixture = TestBed.createComponent(Contact);
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;
    fillAndSubmit(el);

    await vi.waitFor(() => {
      expect(el.querySelector('.form-note--error')?.textContent).toContain('isn’t connected');
    });
    expect(fetchMock).not.toHaveBeenCalled();
  });
});
