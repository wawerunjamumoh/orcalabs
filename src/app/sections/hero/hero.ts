import { Component, inject } from '@angular/core';
import { Analytics } from '../../core/analytics';

@Component({
  selector: 'app-hero',
  templateUrl: './hero.html',
})
export class Hero {
  private readonly analytics = inject(Analytics);

  /** The main conversion path; worth counting separately from a contact pageview. */
  protected onPrimaryCta(): void {
    this.analytics.track('inquiry-start');
  }
}
