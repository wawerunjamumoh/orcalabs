import { Component, inject, signal } from '@angular/core';
import { Analytics } from './core/analytics';
import { About } from './sections/about/about';
import { Contact } from './sections/contact/contact';
import { Faq } from './sections/faq/faq';
import { Hero } from './sections/hero/hero';
import { Privacy } from './sections/privacy/privacy';
import { Process } from './sections/process/process';
import { Projects } from './sections/projects/projects';
import { Services } from './sections/services/services';
import { TechStack } from './sections/tech-stack/tech-stack';
import { Trust } from './sections/trust/trust';

@Component({
  selector: 'app-root',
  imports: [Hero, Trust, TechStack, Services, Projects, Process, Faq, About, Contact, Privacy],
  templateUrl: './app.html',
})
export class App {
  private readonly analytics = inject(Analytics);

  constructor() {
    this.analytics.init();
  }

  protected readonly navLinks = [
    { label: 'About', id: 'about' },
    { label: 'Tech Stack', id: 'stack' },
    { label: 'Services', id: 'services' },
    { label: 'Work', id: 'projects' },
    { label: 'Process', id: 'process' },
    { label: 'FAQ', id: 'faq' },
    { label: 'Contact', id: 'contact' },
  ];

  protected readonly menuOpen = signal(false);
  // The class is applied to <html> before first paint (see index.html), so the
  // signal reads the current state rather than localStorage again.
  protected readonly darkMode = signal(
    document.documentElement.classList.contains('dark-mode'),
  );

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
}
