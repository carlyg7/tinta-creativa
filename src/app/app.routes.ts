
import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/intro/intro').then((m) => m.Intro),
  },
  {
    path: 'home',
    loadComponent: () =>
      import('./pages/home/home').then((m) => m.Home),
  },
  {
    path: 'catalogo',
    loadComponent: () =>
      import('./pages/catalogo/catalogo').then((m) => m.Catalogo),
  },
  {
    path: 'contacto',
    loadComponent: () =>
      import('./pages/contacto/contacto').then((m) => m.Contacto),
  },
  {
    path: '**',
    redirectTo: '',
  },
];
