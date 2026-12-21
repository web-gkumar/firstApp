import type { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', loadChildren: () => import('./tabs/tabs.routes').then((m) => m.routes) },
  { path: 'search', loadComponent: () => import('./components/search/search.page').then((m) => m.SearchPage) },
  { path: 'sidenav', loadComponent: () => import('./components/sidenav/sidenav.page').then((m) => m.SidenavPage) },
  {
    path: 'productlist',
    loadComponent: () => import('./components/productlist/productlist.page').then((m) => m.ProductlistPage),
  },
  {
    path: 'productdetails',
    loadComponent: () => import('./components/productdetails/productdetails.page').then((m) => m.ProductdetailsPage),
  },
  {
    path: 'hometotalcard',
    loadComponent: () => import('./components/hometotalcard/hometotalcard.page').then((m) => m.HometotalcardPage),
  },
  {
    path: 'profile-products',
    loadComponent: () =>
      import('./components/profile-products/profile-products.page').then((m) => m.ProfileProductsPage),
  },
];
