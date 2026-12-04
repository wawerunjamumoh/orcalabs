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

  function fillAndSubmit(el: HTMLElement): void {
    (el.querySelector('#name') as HTMLInputElement).value = 'Ada Lovelace';
    (el.querySelector('#email') as HTMLInputElement).value = 'ada@example.com';
    (el.querySelector('#service') as HTMLSelectElement).value =
      'Web application / internal tool';
    (el.querySelector('#budget') as HTMLSelectElement).value = 'KES 75,000 – 150,000';
    (el.querySelector('#timeline') as HTMLSelectElement).value = 'Within a month';
    (el.querySelector('#message') as HTMLTextAreaElement).value = 'Hello there';

    el.querySelector('form')!.dispatchEvent(
      new Event('submit', { bubbles: true, cancelable: true }),
    );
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
      expect(el.querySelector('.form-note')?.textContent).toContain('Message saved');
    });

    expect(fetchMock).toHaveBeenCalledWith(environment.contactFormEndpoint, {
      method: 'POST',
      body: JSON.stringify({
        name: 'Ada Lovelace',
        email: 'ada@example.com',
        service: 'Web application / internal tool',
        budget: 'KES 75,000 – 150,000',
        timeline: 'Within a month',
        message: 'Hello there',
      }),
    });
    expect(el.querySelector('.form-note')?.classList).toContain('form-note--success');
    expect((el.querySelector('#name') as HTMLInputElement).value).toBe('');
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
