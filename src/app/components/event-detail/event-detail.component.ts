import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  computed,
  effect,
  inject,
  signal,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { DomSanitizer, SafeResourceUrl, Title } from '@angular/platform-browser';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map } from 'rxjs';
import { GigScheduleService } from '../../services/gig-schedule.service';

@Component({
  selector: 'app-event-detail',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './event-detail.component.html',
  styleUrl: './event-detail.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EventDetailComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly sanitizer = inject(DomSanitizer);
  private readonly titleService = inject(Title);
  private readonly destroyRef = inject(DestroyRef);
  readonly scheduleService = inject(GigScheduleService);

  readonly whatsappUrl = 'https://wa.me/34663034905';
  readonly instagramUrl = 'https://www.instagram.com/thebeatles_duo/';

  private readonly eventId = toSignal(
    this.route.paramMap.pipe(map((params) => params.get('id') ?? '')),
    { initialValue: '' }
  );

  readonly gig = computed(() => this.scheduleService.getGigById(this.eventId()));

  readonly venue = computed(() => {
    const currentGig = this.gig();
    return currentGig ? this.scheduleService.getVenueByKey(currentGig.venue) : null;
  });

  readonly relatedGigs = computed(() => {
    const currentGig = this.gig();
    if (!currentGig) {
      return [];
    }
    return this.scheduleService.getRelatedGigsForVenue(currentGig.venue, currentGig.id);
  });

  readonly mapEmbedUrl = computed<SafeResourceUrl | null>(() => {
    const currentVenue = this.venue();
    if (!currentVenue) {
      return null;
    }
    const rawUrl = this.scheduleService.buildMapEmbedUrl(currentVenue);
    return this.sanitizer.bypassSecurityTrustResourceUrl(rawUrl);
  });

  readonly formattedCoords = computed(() => {
    const currentVenue = this.venue();
    if (!currentVenue) {
      return '';
    }
    const latDir = currentVenue.latitude >= 0 ? 'N' : 'S';
    const lngDir = currentVenue.longitude >= 0 ? 'E' : 'O';
    return `${Math.abs(currentVenue.latitude).toFixed(4)}° ${latDir} · ${Math.abs(currentVenue.longitude).toFixed(4)}° ${lngDir}`;
  });

  readonly isMapLoaded = signal(false);
  readonly addressCopied = signal(false);
  private copyResetTimer: ReturnType<typeof setTimeout> | null = null;

  constructor() {
    effect(() => {
      const currentGig = this.gig();
      const currentVenue = this.venue();
      this.isMapLoaded.set(false);
      this.addressCopied.set(false);

      if (currentGig && currentVenue) {
        this.titleService.setTitle(
          `${currentGig.dateDisplay} · ${currentVenue.shortName} (${currentVenue.city}) — The Beatles Duo`
        );
      } else {
        this.titleService.setTitle('Fecha no encontrada — The Beatles Duo');
      }
    });

    this.destroyRef.onDestroy(() => {
      this.titleService.setTitle('The Beatles Duo — Live Electric Tribute | Tour 2027');
      if (this.copyResetTimer !== null) {
        clearTimeout(this.copyResetTimer);
      }
    });
  }

  onMapLoad(): void {
    this.isMapLoaded.set(true);
  }

  async copyVenueAddress(): Promise<void> {
    const currentVenue = this.venue();
    if (!currentVenue) {
      return;
    }

    const fullAddress = `${currentVenue.name}, ${currentVenue.address}, ${currentVenue.postalAndProvince}`;
    try {
      await navigator.clipboard.writeText(fullAddress);
      this.addressCopied.set(true);
      if (this.copyResetTimer !== null) {
        clearTimeout(this.copyResetTimer);
      }
      this.copyResetTimer = setTimeout(() => {
        this.addressCopied.set(false);
      }, 2400);
    } catch {
      this.addressCopied.set(false);
    }
  }
}
