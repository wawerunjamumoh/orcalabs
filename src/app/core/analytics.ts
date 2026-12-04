import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';

type Umami = {
  track: (name: string, data?: Record<string, string | number | boolean>) => void;
};

/**
 * Cookieless visit counting through Umami Cloud.
 *
 * The tracker is only injected when `environment.analyticsWebsiteId` is set, so
 * local builds and previews send nothing. Set the id once in
 * `src/environments/environment.ts` to switch it on.
 */
@Injectable({ providedIn: 'root' })
export class Analytics {
  private loaded = false;

  init(): void {
    const websiteId = environment.analyticsWebsiteId;
    if (this.loaded || !websiteId || typeof document === 'undefined') {
      return;
    }

    this.loaded = true;
    const script = document.createElement('script');
    script.defer = true;
    script.src = 'https://cloud.umami.is/script.js';
    script.setAttribute('data-website-id', websiteId);
    // Belt and braces: the tracker also refuses to run on other hostnames, so
    // localhost and preview URLs stay out of the numbers.
    script.setAttribute('data-domains', 'orcalabs-delta.vercel.app');
    document.head.appendChild(script);
  }

  /** Count an action that a pageview cannot show, e.g. a form submission. */
  track(event: string): void {
    const umami = (window as unknown as { umami?: Umami }).umami;
    umami?.track(event);
  }
}
