export type VenueKey =
  | "Paddy's Point"
  | 'Saxo'
  | 'Chester Rock'
  | 'Emporio Gourmet'
  | 'The Robins'
  | 'Puerta Falsa';

export type VenueFilter = 'ALL' | VenueKey;

export interface GigEvent {
  readonly id: string;
  readonly isoDate: string;
  readonly dayNumber: string;
  readonly monthShort: string;
  readonly monthFull: string;
  readonly weekday: string;
  readonly dateDisplay: string;
  readonly time: string | null;
  readonly venue: VenueKey;
  readonly city: string;
  readonly note?: string;
}

export interface GigMonthGroup {
  readonly monthKey: string;
  readonly monthName: string;
  readonly year: string;
  readonly gigs: readonly GigEvent[];
}

export interface VenueLocation {
  readonly key: VenueKey;
  readonly id: string;
  readonly name: string;
  readonly shortName: string;
  readonly city: string;
  readonly areaLabel: string;
  readonly address: string;
  readonly postalAndProvince: string;
  readonly latitude: number;
  readonly longitude: number;
  readonly mapQuery: string;
  readonly directionsUrl: string;
  readonly mapsPlaceUrl: string;
  readonly imageSrc: string;
  readonly imageAlt: string;
  readonly imageWidth: number;
  readonly imageHeight: number;
  readonly gigsLabel: string;
  readonly description: string;
}
