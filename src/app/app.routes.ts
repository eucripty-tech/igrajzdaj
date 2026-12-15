import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Courts } from './pages/courts/courts';
import { CourtDetail } from './pages/court-detail/court-detail';
import { Reservations } from './pages/reservations/reservations';
import { Login } from './pages/login/login';
import { Register } from './pages/register/register';
import { Admin } from './pages/admin/admin';
import { About } from './pages/about/about';
import { NotFound } from './pages/not-found/not-found';

/*
 * Poti aplikacije. Vse strani so del glavnega paketa, zato se odprejo takoj,
 * tudi če razvojni strežnik medtem ni več dosegljiv.
 */
export const routes: Routes = [
  { path: '', component: Home, title: 'IgrajZdaj – domov' },
  { path: 'igrisca', component: Courts, title: 'Igrišča – IgrajZdaj' },
  { path: 'igrisca/:id', component: CourtDetail, title: 'Podrobnosti igrišča – IgrajZdaj' },
  // pozneje zaščiteno z authGuard (samo prijavljeni uporabniki)
  { path: 'moje-rezervacije', component: Reservations, title: 'Moje rezervacije – IgrajZdaj' },
  { path: 'prijava', component: Login, title: 'Prijava – IgrajZdaj' },
  { path: 'registracija', component: Register, title: 'Registracija – IgrajZdaj' },
  // pozneje zaščiteno z adminGuard (samo vloga administrator)
  { path: 'admin', component: Admin, title: 'Administracija – IgrajZdaj' },
  { path: 'o-aplikaciji', component: About, title: 'O aplikaciji in kontakt – IgrajZdaj' },
  { path: '**', component: NotFound, title: 'Stran ne obstaja – IgrajZdaj' },
];
