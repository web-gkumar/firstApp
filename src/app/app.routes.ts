import type { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', loadChildren: () => import('./tabs/tabs.routes').then((m) => m.routes) },
  { path: 'search', loadComponent: () => import('./components/search/search.page').then((m) => m.SearchPage) },
  { path: 'sidenav', loadComponent: () => import('./components/sidenav/sidenav.page').then((m) => m.SidenavPage) },
  {
    path: 'loader',
    loadComponent: () => import('./components/loader/loader.page').then((m) => m.LoaderPage),
  },
];
