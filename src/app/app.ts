import { Component, signal } from '@angular/core';
import { About } from './sections/about/about';
import { Contact } from './sections/contact/contact';
import { Hero } from './sections/hero/hero';
import { Projects } from './sections/projects/projects';
import { TechStack } from './sections/tech-stack/tech-stack';

@Component({
  selector: 'app-root',
  imports: [Hero, TechStack, Projects, About, Contact],
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly navLinks = [
    { label: 'About', id: 'about' },
    { label: 'Tech Stack', id: 'stack' },
    { label: 'Projects', id: 'projects' },
    { label: 'Contact', id: 'contact' },
  ];

  protected readonly menuOpen = signal(false);
  protected readonly darkMode = signal(this.savedTheme());

  protected toggleTheme(): void {
    this.darkMode.update((dark) => {
      const next = !dark;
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

  private savedTheme(): boolean {
    try {
      return localStorage.getItem('orcalabs-theme') === 'dark';
    } catch {
      return false;
    }
  }
}
