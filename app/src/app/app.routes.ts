import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', pathMatch: 'full', title: 'title.home', loadComponent: () => import('./pages/home/home-page.component').then((m) => m.HomePageComponent) },
  { path: 'quienes-somos', title: 'title.about', loadComponent: () => import('./pages/about/about-page.component').then((m) => m.AboutPageComponent) },
  { path: 'carta', title: 'title.menu', loadComponent: () => import('./pages/menu/menu-page.component').then((m) => m.MenuPageComponent) },
  { path: 'reservas', title: 'title.reservations', loadComponent: () => import('./pages/reservations/reservations-page.component').then((m) => m.ReservationsPageComponent) },
  { path: 'contacto', title: 'title.contact', loadComponent: () => import('./pages/contact/contact-page.component').then((m) => m.ContactPageComponent) },
  { path: 'aviso-legal', title: 'title.legal', data: { heading: 'title.legal' }, loadComponent: () => import('./pages/legal/legal-page.component').then((m) => m.LegalPageComponent) },
  { path: 'privacidad', title: 'title.privacy', data: { heading: 'title.privacy' }, loadComponent: () => import('./pages/legal/legal-page.component').then((m) => m.LegalPageComponent) },
  { path: 'cookies', title: 'title.cookies', data: { heading: 'title.cookies' }, loadComponent: () => import('./pages/legal/legal-page.component').then((m) => m.LegalPageComponent) },
  { path: '**', title: 'title.notFound', loadComponent: () => import('./pages/not-found/not-found-page.component').then((m) => m.NotFoundPageComponent) },
];
