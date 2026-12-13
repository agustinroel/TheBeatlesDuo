import { Routes } from '@angular/router';
import { EventDetailComponent } from './components/event-detail/event-detail.component';
import { HomePageComponent } from './components/home-page/home-page.component';

export const routes: Routes = [
  {
    path: '',
    component: HomePageComponent,
    pathMatch: 'full',
  },
  {
    path: 'evento/:id',
    component: EventDetailComponent,
  },
  {
    path: '**',
    redirectTo: '',
  },
];
