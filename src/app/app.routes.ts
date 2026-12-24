
import { Routes } from '@angular/router';

import { EventList } from './event-list/event-list';
import { EventDetails } from './event-details/event-details';
import { NotFound } from './not-found/not-found';

export const routes: Routes = [

  // Redirection de la page d'accueil vers /events
  {
    path: '',
    redirectTo: 'events',
    pathMatch: 'full'
  },

  // Liste des événements
  {
    path: 'events',
    component: EventList
  },

  // Détails d'un événement selon son identifiant
  {
    path: 'events/:id',
    component: EventDetails
  },

  // Page About avec Lazy Loading
  {
    path: 'about',
    loadComponent: () =>
      import('./about/about').then(module => module.About)
  },

  // Toutes les autres URL
  {
    path: '**',
    component: NotFound
  }

];
