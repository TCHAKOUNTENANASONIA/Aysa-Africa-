import { Routes } from '@angular/router';

/** Chaque page est chargée à la demande (lazy loading). */
export const routes: Routes = [
  { path: '', title: 'Accueil — AYSA AFRICA', loadComponent: () => import('./pages/accueil/accueil').then(m => m.Accueil) },
  { path: 'a-propos', title: 'À propos — AYSA AFRICA', loadComponent: () => import('./pages/a-propos/a-propos').then(m => m.APropos) },
  { path: 'programmes', title: 'Programmes — AYSA AFRICA', loadComponent: () => import('./pages/programmes/programmes').then(m => m.Programmes) },
  { path: 'actualites', title: 'Actualités — AYSA AFRICA', loadComponent: () => import('./pages/actualites/actualites').then(m => m.Actualites) },
  { path: 'contact', title: 'Contact — AYSA AFRICA', loadComponent: () => import('./pages/contact/contact').then(m => m.Contact) },
  { path: '**', redirectTo: '' }, // adresse inconnue : retour à l'accueil
];
