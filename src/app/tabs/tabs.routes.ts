import type { Routes } from '@angular/router';

import { TabsPage } from './tabs.page';

export const routes: Routes = [
  {
    path: 'myApp',
    component: TabsPage,
    children: [
      { path: 'home', loadComponent: () => import('../tab1/tab1.page').then((m) => m.Tab1Page) },
      { path: 'buyers', loadComponent: () => import('../tab2/tab2.page').then((m) => m.Tab2Page)},
      { path: 'sellers', loadComponent: () => import('../tab3/tab3.page').then((m) => m.Tab3Page)},
      { path: 'productlist', loadComponent: () => import('../tab4/tab4.page').then((m) => m.Tab4Page)},
      { path: 'settings', loadComponent: () => import('../tab5/tab5.page').then((m) => m.Tab5Page)},
      { path: '', redirectTo: '/myApp/home', pathMatch: 'full'},
    ],
  },
  { path: '', redirectTo: '/myApp/home', pathMatch: 'full'},
];
