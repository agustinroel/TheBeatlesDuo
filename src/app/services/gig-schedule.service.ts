import { Injectable, computed, signal } from '@angular/core';
import {
  GigEvent,
  GigMonthGroup,
  VenueFilter,
  VenueKey,
  VenueLocation,
} from '../models/gig-event.model';

function buildDirectionsUrl(destinationQuery: string): string {
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(destinationQuery)}&travelmode=driving`;
}

function buildPlaceSearchUrl(query: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

const VENUES_CATALOG: readonly VenueLocation[] = [
  {
    key: "Paddy's Point",
    id: 'paddys-point',
    name: "Paddy's Point Irish Bar & Restaurant",
    shortName: "Paddy's Point",
    city: 'Torrevieja',
    areaLabel: 'Torrevieja · La Zenia',
    address: 'C.C. Zenia Golf, Calle Flores, 13',
    postalAndProvince: '03189 La Zenia, Orihuela Costa, Alicante',
    latitude: 37.9252,
    longitude: -0.7299,
    mapQuery: "Paddy's Point Irish Bar & Restaurant, Calle Flores, 13, 03189 La Zenia, Alicante",
    directionsUrl: buildDirectionsUrl(
      "Paddy's Point Irish Bar & Restaurant, Calle Flores, 13, 03189 La Zenia, Alicante"
    ),
    mapsPlaceUrl: buildPlaceSearchUrl(
      "Paddy's Point Irish Bar & Restaurant, Calle Flores, 13, 03189 La Zenia, Alicante"
    ),
    imageSrc: '/images/paddys.png',
    imageAlt: "Logo oficial de Paddy's Point Irish Pub en La Zenia, Torrevieja",
    imageWidth: 434,
    imageHeight: 434,
    gigsLabel: '11 fechas en 2027',
    description:
      'Referente de la música en directo en La Zenia desde 1999, con ambiente de pub irlandés clásico y terraza.',
  },
  {
    key: 'Saxo',
    id: 'saxo-moraira',
    name: 'Saxo Disco Garden',
    shortName: 'Saxo',
    city: 'Moraira',
    areaLabel: 'Moraira · Costa Blanca',
    address: 'Ctra. Moraira a Calpe, 18',
    postalAndProvince: '03724 Moraira, Alicante',
    latitude: 38.68931,
    longitude: 0.12923,
    mapQuery: 'Saxo Disco Garden, Ctra. Moraira a Calpe, 18, 03724 Moraira, Alicante',
    directionsUrl: buildDirectionsUrl(
      'Saxo Disco Garden, Ctra. Moraira a Calpe, 18, 03724 Moraira, Alicante'
    ),
    mapsPlaceUrl: buildPlaceSearchUrl(
      'Saxo Disco Garden, Ctra. Moraira a Calpe, 18, 03724 Moraira, Alicante'
    ),
    imageSrc: '/images/saxo.png',
    imageAlt: 'Logo oficial de Saxo Moraira',
    imageWidth: 600,
    imageHeight: 259,
    gigsLabel: '12 fechas en 2027',
    description:
      'Jardín al aire libre y sala de música en vivo junto a la costa de Moraira, cita habitual cada primer domingo de mes.',
  },
  {
    key: 'Chester Rock',
    id: 'chester-rock',
    name: 'Chester Rock & Grill',
    shortName: 'Chester Rock',
    city: 'San Fulgencio',
    areaLabel: 'San Fulgencio · La Marina',
    address: 'Calle Mar Egeo, 2',
    postalAndProvince: '03177 San Fulgencio, Alicante',
    latitude: 38.1186428,
    longitude: -0.6580542,
    mapQuery: 'Chester Rock & Grill, Calle Mar Egeo, 2, 03177 San Fulgencio, Alicante',
    directionsUrl: buildDirectionsUrl(
      'Chester Rock & Grill, Calle Mar Egeo, 2, 03177 San Fulgencio, Alicante'
    ),
    mapsPlaceUrl: 'https://share.google/kZo8B5IOjd3lbMYyH',
    imageSrc: '/images/chester.jpg',
    imageAlt: 'Logo oficial de Chester Rock & Grill en San Fulgencio',
    imageWidth: 768,
    imageHeight: 768,
    gigsLabel: '11 fechas en 2027',
    description:
      'Rock bar, parrilla y escenario habitual de tributos y directos en la urbanización La Marina de San Fulgencio.',
  },
  {
    key: 'Emporio Gourmet',
    id: 'emporio-gourmet',
    name: 'Emporio Gourmet',
    shortName: 'Emporio Gourmet',
    city: 'La Manga del Mar Menor',
    areaLabel: 'La Manga del Mar Menor · Murcia',
    address: 'Plaza Calnegre · Galerías El Flamenco (Km 4)',
    postalAndProvince: '30380 La Manga del Mar Menor, Murcia',
    latitude: 37.6685755,
    longitude: -0.7311942,
    mapQuery: 'Pub Restaurante Emporio Gourmet y Copas, Plaza Calnegre, 30380 La Manga, Murcia',
    directionsUrl: buildDirectionsUrl(
      'Pub Restaurante Emporio Gourmet y Copas, Plaza Calnegre, 30380 La Manga, Murcia'
    ),
    mapsPlaceUrl: buildPlaceSearchUrl(
      'Pub Restaurante Emporio Gourmet y Copas, Plaza Calnegre, 30380 La Manga, Murcia'
    ),
    imageSrc: '/images/emporio-gourmet.svg',
    imageAlt: 'Emblema de Emporio Gourmet en La Manga del Mar Menor, Murcia',
    imageWidth: 420,
    imageHeight: 200,
    gigsLabel: '30 de enero · 2027',
    description:
      'Restaurante gourmet y pub de copas en Plaza Calnegre (Km 4 de La Manga), punto de encuentro para cenas y música en directo junto al Mar Menor.',
  },
  {
    key: 'The Robins',
    id: 'the-robins',
    name: "The Robin's Irish Pub",
    shortName: 'The Robins',
    city: 'Alicante',
    areaLabel: 'Alicante · Centro',
    address: 'Calle de la Virgen del Socorro, 66',
    postalAndProvince: '03002 Alicante',
    latitude: 38.35134,
    longitude: -0.47355,
    mapQuery: "The Robin's Pub, Calle de la Virgen del Socorro, 66, 03002 Alicante",
    directionsUrl: buildDirectionsUrl(
      "The Robin's Pub, Calle de la Virgen del Socorro, 66, 03002 Alicante"
    ),
    mapsPlaceUrl: buildPlaceSearchUrl(
      "The Robin's Pub, Calle de la Virgen del Socorro, 66, 03002 Alicante"
    ),
    imageSrc: '/images/robins.png',
    imageAlt: "Logo oficial de The Robin's Irish Pub en Alicante",
    imageWidth: 620,
    imageHeight: 349,
    gigsLabel: '2 fechas en 2027',
    description:
      'Auténtico pub irlandés a los pies del castillo de Santa Bárbara en Alicante, dedicado a la música en directo y jam sessions.',
  },
  {
    key: 'Puerta Falsa',
    id: 'puerta-falsa',
    name: 'La Puerta Falsa',
    shortName: 'Puerta Falsa',
    city: 'Murcia',
    areaLabel: 'Murcia · Centro Histórico',
    address: 'Calle San Martín de Porres, 5',
    postalAndProvince: '30001 Murcia',
    latitude: 37.9891196,
    longitude: -1.1260734,
    mapQuery: 'La Puerta Falsa, Calle San Martín de Porres, 5, 30001 Murcia',
    directionsUrl: buildDirectionsUrl(
      'La Puerta Falsa, Calle San Martín de Porres, 5, 30001 Murcia'
    ),
    mapsPlaceUrl: buildPlaceSearchUrl(
      'La Puerta Falsa, Calle San Martín de Porres, 5, 30001 Murcia'
    ),
    imageSrc: '/images/puertafalsa.png',
    imageAlt: 'Logo oficial de La Puerta Falsa en Murcia',
    imageWidth: 522,
    imageHeight: 208,
    gigsLabel: 'Sala de conciertos',
    description:
      'Emblemático café-teatro y sala de conciertos íntima en el corazón de Murcia, en activo desde 1986.',
  },
];

const INITIAL_2027_GIGS: readonly GigEvent[] = [
  {
    id: '2027-01-03-saxo',
    isoDate: '2027-01-03',
    dayNumber: '03',
    monthShort: 'ENE',
    monthFull: 'Enero 2027',
    weekday: 'Domingo',
    dateDisplay: '3 de enero de 2027',
    time: null,
    venue: 'Saxo',
    city: 'Moraira',
    note: 'Primer domingo de mes',
  },
  {
    id: '2027-01-04-paddys',
    isoDate: '2027-01-04',
    dayNumber: '04',
    monthShort: 'ENE',
    monthFull: 'Enero 2027',
    weekday: 'Lunes',
    dateDisplay: '4 de enero de 2027',
    time: null,
    venue: "Paddy's Point",
    city: 'Torrevieja',
  },
  {
    id: '2027-01-30-emporio-gourmet',
    isoDate: '2027-01-30',
    dayNumber: '30',
    monthShort: 'ENE',
    monthFull: 'Enero 2027',
    weekday: 'Sábado',
    dateDisplay: '30 de enero de 2027',
    time: null,
    venue: 'Emporio Gourmet',
    city: 'La Manga (Murcia)',
  },
  {
    id: '2027-01-31-chester-rock',
    isoDate: '2027-01-31',
    dayNumber: '31',
    monthShort: 'ENE',
    monthFull: 'Enero 2027',
    weekday: 'Domingo',
    dateDisplay: '31 de enero de 2027',
    time: null,
    venue: 'Chester Rock',
    city: 'San Fulgencio',
  },
  {
    id: '2027-02-07-saxo',
    isoDate: '2027-02-07',
    dayNumber: '07',
    monthShort: 'FEB',
    monthFull: 'Febrero 2027',
    weekday: 'Domingo',
    dateDisplay: '7 de febrero de 2027',
    time: null,
    venue: 'Saxo',
    city: 'Moraira',
    note: 'Primer domingo de mes',
  },
  {
    id: '2027-02-15-paddys',
    isoDate: '2027-02-15',
    dayNumber: '15',
    monthShort: 'FEB',
    monthFull: 'Febrero 2027',
    weekday: 'Lunes',
    dateDisplay: '15 de febrero de 2027',
    time: null,
    venue: "Paddy's Point",
    city: 'Torrevieja',
  },
  {
    id: '2027-02-28-chester-rock',
    isoDate: '2027-02-28',
    dayNumber: '28',
    monthShort: 'FEB',
    monthFull: 'Febrero 2027',
    weekday: 'Domingo',
    dateDisplay: '28 de febrero de 2027',
    time: null,
    venue: 'Chester Rock',
    city: 'San Fulgencio',
  },
  {
    id: '2027-03-07-saxo',
    isoDate: '2027-03-07',
    dayNumber: '07',
    monthShort: 'MAR',
    monthFull: 'Marzo 2027',
    weekday: 'Domingo',
    dateDisplay: '7 de marzo de 2027',
    time: null,
    venue: 'Saxo',
    city: 'Moraira',
    note: 'Primer domingo de mes',
  },
  {
    id: '2027-03-19-puerta-falsa',
    isoDate: '2027-03-19',
    dayNumber: '19',
    monthShort: 'MAR',
    monthFull: 'Marzo 2027',
    weekday: 'Viernes',
    dateDisplay: '19 de marzo de 2027',
    time: null,
    venue: 'Puerta Falsa',
    city: 'Murcia',
  },
  {
    id: '2027-03-22-paddys',
    isoDate: '2027-03-22',
    dayNumber: '22',
    monthShort: 'MAR',
    monthFull: 'Marzo 2027',
    weekday: 'Lunes',
    dateDisplay: '22 de marzo de 2027',
    time: null,
    venue: "Paddy's Point",
    city: 'Torrevieja',
  },
  {
    id: '2027-03-28-chester-rock',
    isoDate: '2027-03-28',
    dayNumber: '28',
    monthShort: 'MAR',
    monthFull: 'Marzo 2027',
    weekday: 'Domingo',
    dateDisplay: '28 de marzo de 2027',
    time: null,
    venue: 'Chester Rock',
    city: 'San Fulgencio',
  },
  {
    id: '2027-04-04-saxo',
    isoDate: '2027-04-04',
    dayNumber: '04',
    monthShort: 'ABR',
    monthFull: 'Abril 2027',
    weekday: 'Domingo',
    dateDisplay: '4 de abril de 2027',
    time: null,
    venue: 'Saxo',
    city: 'Moraira',
    note: 'Primer domingo de mes',
  },
  {
    id: '2027-04-12-paddys',
    isoDate: '2027-04-12',
    dayNumber: '12',
    monthShort: 'ABR',
    monthFull: 'Abril 2027',
    weekday: 'Lunes',
    dateDisplay: '12 de abril de 2027',
    time: null,
    venue: "Paddy's Point",
    city: 'Torrevieja',
  },
  {
    id: '2027-04-23-chester-rock',
    isoDate: '2027-04-23',
    dayNumber: '23',
    monthShort: 'ABR',
    monthFull: 'Abril 2027',
    weekday: 'Viernes',
    dateDisplay: '23 de abril de 2027',
    time: null,
    venue: 'Chester Rock',
    city: 'San Fulgencio',
  },
  {
    id: '2027-05-02-saxo',
    isoDate: '2027-05-02',
    dayNumber: '02',
    monthShort: 'MAY',
    monthFull: 'Mayo 2027',
    weekday: 'Domingo',
    dateDisplay: '2 de mayo de 2027',
    time: null,
    venue: 'Saxo',
    city: 'Moraira',
    note: 'Primer domingo de mes',
  },
  {
    id: '2027-05-10-paddys',
    isoDate: '2027-05-10',
    dayNumber: '10',
    monthShort: 'MAY',
    monthFull: 'Mayo 2027',
    weekday: 'Lunes',
    dateDisplay: '10 de mayo de 2027',
    time: null,
    venue: "Paddy's Point",
    city: 'Torrevieja',
  },
  {
    id: '2027-05-30-chester-rock',
    isoDate: '2027-05-30',
    dayNumber: '30',
    monthShort: 'MAY',
    monthFull: 'Mayo 2027',
    weekday: 'Domingo',
    dateDisplay: '30 de mayo de 2027',
    time: null,
    venue: 'Chester Rock',
    city: 'San Fulgencio',
  },
  {
    id: '2027-06-06-saxo',
    isoDate: '2027-06-06',
    dayNumber: '06',
    monthShort: 'JUN',
    monthFull: 'Junio 2027',
    weekday: 'Domingo',
    dateDisplay: '6 de junio de 2027',
    time: null,
    venue: 'Saxo',
    city: 'Moraira',
    note: 'Primer domingo de mes',
  },
  {
    id: '2027-06-14-paddys',
    isoDate: '2027-06-14',
    dayNumber: '14',
    monthShort: 'JUN',
    monthFull: 'Junio 2027',
    weekday: 'Lunes',
    dateDisplay: '14 de junio de 2027',
    time: null,
    venue: "Paddy's Point",
    city: 'Torrevieja',
  },
  {
    id: '2027-06-27-chester-rock',
    isoDate: '2027-06-27',
    dayNumber: '27',
    monthShort: 'JUN',
    monthFull: 'Junio 2027',
    weekday: 'Domingo',
    dateDisplay: '27 de junio de 2027',
    time: null,
    venue: 'Chester Rock',
    city: 'San Fulgencio',
  },
  {
    id: '2027-07-04-saxo',
    isoDate: '2027-07-04',
    dayNumber: '04',
    monthShort: 'JUL',
    monthFull: 'Julio 2027',
    weekday: 'Domingo',
    dateDisplay: '4 de julio de 2027',
    time: null,
    venue: 'Saxo',
    city: 'Moraira',
    note: 'Primer domingo de mes',
  },
  {
    id: '2027-07-12-paddys',
    isoDate: '2027-07-12',
    dayNumber: '12',
    monthShort: 'JUL',
    monthFull: 'Julio 2027',
    weekday: 'Lunes',
    dateDisplay: '12 de julio de 2027',
    time: null,
    venue: "Paddy's Point",
    city: 'Torrevieja',
  },
  {
    id: '2027-07-25-chester-rock',
    isoDate: '2027-07-25',
    dayNumber: '25',
    monthShort: 'JUL',
    monthFull: 'Julio 2027',
    weekday: 'Domingo',
    dateDisplay: '25 de julio de 2027',
    time: null,
    venue: 'Chester Rock',
    city: 'San Fulgencio',
  },
  {
    id: '2027-08-01-saxo',
    isoDate: '2027-08-01',
    dayNumber: '01',
    monthShort: 'AGO',
    monthFull: 'Agosto 2027',
    weekday: 'Domingo',
    dateDisplay: '1 de agosto de 2027',
    time: null,
    venue: 'Saxo',
    city: 'Moraira',
    note: 'Primer domingo de mes',
  },
  {
    id: '2027-08-09-paddys',
    isoDate: '2027-08-09',
    dayNumber: '09',
    monthShort: 'AGO',
    monthFull: 'Agosto 2027',
    weekday: 'Lunes',
    dateDisplay: '9 de agosto de 2027',
    time: null,
    venue: "Paddy's Point",
    city: 'Torrevieja',
  },
  {
    id: '2027-08-13-the-robins',
    isoDate: '2027-08-13',
    dayNumber: '13',
    monthShort: 'AGO',
    monthFull: 'Agosto 2027',
    weekday: 'Viernes',
    dateDisplay: '13 de agosto de 2027',
    time: null,
    venue: 'The Robins',
    city: 'Alicante',
  },
  {
    id: '2027-08-29-chester-rock',
    isoDate: '2027-08-29',
    dayNumber: '29',
    monthShort: 'AGO',
    monthFull: 'Agosto 2027',
    weekday: 'Domingo',
    dateDisplay: '29 de agosto de 2027',
    time: null,
    venue: 'Chester Rock',
    city: 'San Fulgencio',
  },
  {
    id: '2027-09-05-saxo',
    isoDate: '2027-09-05',
    dayNumber: '05',
    monthShort: 'SEP',
    monthFull: 'Septiembre 2027',
    weekday: 'Domingo',
    dateDisplay: '5 de septiembre de 2027',
    time: null,
    venue: 'Saxo',
    city: 'Moraira',
    note: 'Primer domingo de mes',
  },
  {
    id: '2027-09-06-paddys',
    isoDate: '2027-09-06',
    dayNumber: '06',
    monthShort: 'SEP',
    monthFull: 'Septiembre 2027',
    weekday: 'Lunes',
    dateDisplay: '6 de septiembre de 2027',
    time: null,
    venue: "Paddy's Point",
    city: 'Torrevieja',
  },
  {
    id: '2027-09-26-chester-rock',
    isoDate: '2027-09-26',
    dayNumber: '26',
    monthShort: 'SEP',
    monthFull: 'Septiembre 2027',
    weekday: 'Domingo',
    dateDisplay: '26 de septiembre de 2027',
    time: null,
    venue: 'Chester Rock',
    city: 'San Fulgencio',
  },
  {
    id: '2027-10-03-saxo',
    isoDate: '2027-10-03',
    dayNumber: '03',
    monthShort: 'OCT',
    monthFull: 'Octubre 2027',
    weekday: 'Domingo',
    dateDisplay: '3 de octubre de 2027',
    time: null,
    venue: 'Saxo',
    city: 'Moraira',
    note: 'Primer domingo de mes',
  },
  {
    id: '2027-10-08-the-robins',
    isoDate: '2027-10-08',
    dayNumber: '08',
    monthShort: 'OCT',
    monthFull: 'Octubre 2027',
    weekday: 'Viernes',
    dateDisplay: '8 de octubre de 2027',
    time: null,
    venue: 'The Robins',
    city: 'Alicante',
  },
  {
    id: '2027-10-11-paddys',
    isoDate: '2027-10-11',
    dayNumber: '11',
    monthShort: 'OCT',
    monthFull: 'Octubre 2027',
    weekday: 'Lunes',
    dateDisplay: '11 de octubre de 2027',
    time: null,
    venue: "Paddy's Point",
    city: 'Torrevieja',
  },
  {
    id: '2027-10-24-chester-rock',
    isoDate: '2027-10-24',
    dayNumber: '24',
    monthShort: 'OCT',
    monthFull: 'Octubre 2027',
    weekday: 'Domingo',
    dateDisplay: '24 de octubre de 2027',
    time: null,
    venue: 'Chester Rock',
    city: 'San Fulgencio',
  },
  {
    id: '2027-11-05-saxo',
    isoDate: '2027-11-05',
    dayNumber: '05',
    monthShort: 'NOV',
    monthFull: 'Noviembre 2027',
    weekday: 'Viernes',
    dateDisplay: 'Viernes 5 de noviembre de 2027',
    time: '18:00 hs',
    venue: 'Saxo',
    city: 'Moraira',
  },
  {
    id: '2027-11-08-paddys',
    isoDate: '2027-11-08',
    dayNumber: '08',
    monthShort: 'NOV',
    monthFull: 'Noviembre 2027',
    weekday: 'Lunes',
    dateDisplay: '8 de noviembre de 2027',
    time: null,
    venue: "Paddy's Point",
    city: 'Torrevieja',
  },
  {
    id: '2027-11-28-chester-rock',
    isoDate: '2027-11-28',
    dayNumber: '28',
    monthShort: 'NOV',
    monthFull: 'Noviembre 2027',
    weekday: 'Domingo',
    dateDisplay: '28 de noviembre de 2027',
    time: null,
    venue: 'Chester Rock',
    city: 'San Fulgencio',
  },
  {
    id: '2027-12-04-saxo',
    isoDate: '2027-12-04',
    dayNumber: '04',
    monthShort: 'DIC',
    monthFull: 'Diciembre 2027',
    weekday: 'Sábado',
    dateDisplay: 'Sábado 4 de diciembre de 2027',
    time: null,
    venue: 'Saxo',
    city: 'Moraira',
  },
];

@Injectable({
  providedIn: 'root',
})
export class GigScheduleService {
  readonly allGigs = signal<readonly GigEvent[]>(INITIAL_2027_GIGS);
  readonly venuesCatalog: readonly VenueLocation[] = VENUES_CATALOG;
  readonly activeVenueFilter = signal<VenueFilter>('ALL');
  readonly highlightedGigId = signal<string | null>(null);

  readonly totalGigsCount = computed(() => this.allGigs().length);

  readonly venueFilters: readonly {
    readonly value: VenueFilter;
    readonly label: string;
    readonly city: string;
  }[] = [
    { value: 'ALL', label: 'Todas las fechas', city: `${INITIAL_2027_GIGS.length} directos` },
    { value: "Paddy's Point", label: "Paddy's Point", city: 'Torrevieja' },
    { value: 'Saxo', label: 'Saxo', city: 'Moraira' },
    { value: 'Chester Rock', label: 'Chester Rock', city: 'San Fulgencio' },
    { value: 'Emporio Gourmet', label: 'Emporio Gourmet', city: 'La Manga' },
    { value: 'The Robins', label: 'The Robins', city: 'Alicante' },
    { value: 'Puerta Falsa', label: 'Puerta Falsa', city: 'Murcia' },
  ];

  readonly filteredGigs = computed(() => {
    const filter = this.activeVenueFilter();
    const list = this.allGigs();
    if (filter === 'ALL') {
      return list;
    }
    return list.filter((gig) => gig.venue === filter);
  });

  readonly groupedFilteredGigs = computed<readonly GigMonthGroup[]>(() => {
    const groups = new Map<string, { monthName: string; year: string; gigs: GigEvent[] }>();

    for (const gig of this.filteredGigs()) {
      const monthKey = gig.isoDate.slice(0, 7);
      let entry = groups.get(monthKey);
      if (!entry) {
        const [monthName = gig.monthFull, year = '2027'] = gig.monthFull.split(' ');
        entry = { monthName, year, gigs: [] };
        groups.set(monthKey, entry);
      }
      entry.gigs.push(gig);
    }

    return Array.from(groups.entries()).map(([monthKey, value]) => ({
      monthKey,
      monthName: value.monthName,
      year: value.year,
      gigs: value.gigs,
    }));
  });

  readonly totalFilteredCount = computed(() => this.filteredGigs().length);

  private readonly venuesByKey = new Map<VenueKey, VenueLocation>(
    VENUES_CATALOG.map((v) => [v.key, v])
  );

  setVenueFilter(filter: VenueFilter): void {
    this.activeVenueFilter.set(filter);
  }

  setHighlightedGig(id: string | null): void {
    this.highlightedGigId.set(id);
  }

  getGigById(id: string): GigEvent | undefined {
    return this.allGigs().find((gig) => gig.id === id);
  }

  getVenueByKey(key: VenueKey): VenueLocation {
    const found = this.venuesByKey.get(key);
    if (!found) {
      return VENUES_CATALOG[0];
    }
    return found;
  }

  getRelatedGigsForVenue(venue: VenueKey, excludeGigId: string): readonly GigEvent[] {
    return this.allGigs().filter((gig) => gig.venue === venue && gig.id !== excludeGigId);
  }

  buildMapEmbedUrl(venue: VenueLocation): string {
    return `https://maps.google.com/maps?q=${encodeURIComponent(venue.mapQuery)}&hl=es&z=16&ie=UTF8&iwloc=B&output=embed`;
  }
}
