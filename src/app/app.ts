import { Component, ElementRef, afterNextRender, inject, signal } from '@angular/core';
import { environment } from '../environments/environment';
import { Analytics } from './core/analytics';
import { About } from './sections/about/about';
import { Contact } from './sections/contact/contact';
import { Faq } from './sections/faq/faq';
import { Hero } from './sections/hero/hero';
import { Privacy } from './sections/privacy/privacy';
import { Problems } from './sections/problems/problems';
import { Process } from './sections/process/process';
import { Projects } from './sections/projects/projects';
import { Services } from './sections/services/services';
import { TechStack } from './sections/tech-stack/tech-stack';
import { Trust } from './sections/trust/trust';

@Component({
  selector: 'app-root',
  imports: [
    Hero,
    Problems,
    Trust,
    TechStack,
    Services,
    Projects,
    Process,
    Faq,
    About,
    Contact,
    Privacy,
  ],
  templateUrl: './app.html',
})
export class App {
  private readonly analytics = inject(Analytics);
  private readonly host = inject(ElementRef<HTMLElement>);

  constructor() {
    this.analytics.init();

    // Keep the floating WhatsApp button clear of the contact panel, which has
    // its own WhatsApp link. It reappears when the visitor scrolls away.
    afterNextRender(() => {
      const contact = this.host.nativeElement.querySelector('#contact');
      if (!contact || typeof IntersectionObserver === 'undefined') {
        return;
      }
      new IntersectionObserver(([entry]) => this.fabHidden.set(entry.isIntersecting), {
        threshold: 0.2,
      }).observe(contact);
    });
  }

  protected readonly fabHidden = signal(false);

  // Ordered the way the page reads, so the menu matches the scroll.
  protected readonly navLinks = [
    { label: 'Services', id: 'services' },
    { label: 'Work', id: 'projects' },
    { label: 'Process', id: 'process' },
    { label: 'FAQ', id: 'faq' },
    { label: 'About', id: 'about' },
    { label: 'Contact', id: 'contact' },
  ];

  protected readonly email = environment.contactEmail;
  protected readonly whatsappHref =
    `https://wa.me/${environment.whatsappNumber}?text=` +
    encodeURIComponent(environment.whatsappMessage);

  protected readonly menuOpen = signal(false);
  // The class is applied to <html> before first paint (see index.html), so the
  // signal reads the current state rather than localStorage again.
  protected readonly darkMode = signal(document.documentElement.classList.contains('dark-mode'));

  protected toggleTheme(): void {
    this.darkMode.update((dark) => {
      const next = !dark;
      document.documentElement.classList.toggle('dark-mode', next);
      try {
        localStorage.setItem('orcalabs-theme', next ? 'dark' : 'light');
      } catch {
        // Storage can be unavailable in private browsing; the theme still toggles.
      }
      return next;
    });
  }

  protected closeMenu(): void {
    this.menuOpen.set(false);
  }

  protected trackWhatsapp(): void {
    this.analytics.track('whatsapp-click');
  }

  protected trackEmail(): void {
    this.analytics.track('email-click');
  }
}
