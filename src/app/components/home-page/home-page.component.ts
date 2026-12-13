import { ChangeDetectionStrategy, Component } from '@angular/core';
import { BookingCtaComponent } from '../booking-cta/booking-cta.component';
import { EventsListComponent } from '../events-list/events-list.component';
import { HeroSectionComponent } from '../hero-section/hero-section.component';

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [HeroSectionComponent, EventsListComponent, BookingCtaComponent],
  template: `
    <app-hero-section />
    <main>
      <app-events-list />
    </main>
    <app-booking-cta />
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomePageComponent {}
