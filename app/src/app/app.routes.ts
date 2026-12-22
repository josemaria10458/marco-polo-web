import { Routes } from '@angular/router';

const brand = 'Marco Polo';

export const routes: Routes = [
  { path: '', pathMatch: 'full', title: `Inicio · ${brand}`, loadComponent: () => import('./pages/home/home-page.component').then((m) => m.HomePageComponent) },
  { path: 'quienes-somos', title: `Quiénes somos · ${brand}`, loadComponent: () => import('./pages/about/about-page.component').then((m) => m.AboutPageComponent) },
  { path: 'carta', title: `Carta · ${brand}`, loadComponent: () => import('./pages/menu/menu-page.component').then((m) => m.MenuPageComponent) },
  { path: 'reservas', title: `Reservas · ${brand}`, loadComponent: () => import('./pages/reservations/reservations-page.component').then((m) => m.ReservationsPageComponent) },
  { path: 'contacto', title: `Contacto · ${brand}`, loadComponent: () => import('./pages/contact/contact-page.component').then((m) => m.ContactPageComponent) },
  { path: 'aviso-legal', title: `Aviso legal · ${brand}`, data: { heading: 'Aviso legal' }, loadComponent: () => import('./pages/not-found/legal-page.component').then((m) => m.LegalPageComponent) },
  { path: 'privacidad', title: `Política de privacidad · ${brand}`, data: { heading: 'Política de privacidad' }, loadComponent: () => import('./pages/not-found/legal-page.component').then((m) => m.LegalPageComponent) },
  { path: 'cookies', title: `Política de cookies · ${brand}`, data: { heading: 'Política de cookies' }, loadComponent: () => import('./pages/not-found/legal-page.component').then((m) => m.LegalPageComponent) },
  { path: '**', title: `Página no encontrada · ${brand}`, loadComponent: () => import('./pages/not-found/not-found-page.component').then((m) => m.NotFoundPageComponent) },
];
