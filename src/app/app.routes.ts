import type { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadChildren: () => import('./tabs/tabs.routes').then((m) => m.routes),
  },
  {
    path: 'header',
    loadComponent: () => import('./components/header/header.page').then((m) => m.HeaderPage),
  },
  {
    path: 'header',
    loadComponent: () => import('./components/header/header.page').then((m) => m.HeaderPage),
  },
  {
    path: 'search',
    loadComponent: () => import('./components/search/search.page').then((m) => m.SearchPage),
  },
  {
    path: 'sidenav',
    loadComponent: () => import('./components/sidenav/sidenav.page').then((m) => m.SidenavPage),
  },
];
