import { Routes } from '@angular/router';
import { Home } from './pages/home/home';

/*
 * Poti aplikacije. Podstrani se nalagajo leno (loadComponent),
 * da je začetni paket manjši in se aplikacija hitreje odpre.
 */
export const routes: Routes = [
  { path: '', component: Home, title: 'IgrajZdaj – domov' },
  {
    path: 'igrisca',
    loadComponent: () => import('./pages/courts/courts').then((m) => m.Courts),
    title: 'Igrišča – IgrajZdaj',
  },
  {
    path: 'igrisca/:id',
    loadComponent: () => import('./pages/court-detail/court-detail').then((m) => m.CourtDetail),
    title: 'Podrobnosti igrišča – IgrajZdaj',
  },
  {
    // pozneje zaščiteno z authGuard (samo prijavljeni uporabniki)
    path: 'moje-rezervacije',
    loadComponent: () => import('./pages/reservations/reservations').then((m) => m.Reservations),
    title: 'Moje rezervacije – IgrajZdaj',
  },
  {
    path: 'prijava',
    loadComponent: () => import('./pages/login/login').then((m) => m.Login),
    title: 'Prijava – IgrajZdaj',
  },
  {
    path: 'registracija',
    loadComponent: () => import('./pages/register/register').then((m) => m.Register),
    title: 'Registracija – IgrajZdaj',
  },
  {
    // pozneje zaščiteno z adminGuard (samo vloga administrator)
    path: 'admin',
    loadComponent: () => import('./pages/admin/admin').then((m) => m.Admin),
    title: 'Administracija – IgrajZdaj',
  },
  {
    path: 'o-aplikaciji',
    loadComponent: () => import('./pages/about/about').then((m) => m.About),
    title: 'O aplikaciji in kontakt – IgrajZdaj',
  },
  {
    path: '**',
    loadComponent: () => import('./pages/not-found/not-found').then((m) => m.NotFound),
    title: 'Stran ne obstaja – IgrajZdaj',
  },
];
