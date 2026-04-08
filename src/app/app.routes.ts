import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'login', // Start the app at the login page
    pathMatch: 'full',
  },
  {
    path: 'login',
    loadComponent: () => import('./features/login/login.page').then((m) => m.LoginPage),
  },
  {
    path: 'products/:id',
    loadComponent: () =>
      import('./features/product-detail').then((m) => m.ProductDetailPage),
  },
  {
    path: 'products',
    loadComponent: () => import('./features/products/products.page').then((m) => m.ProductsPage),
  },
  {
    path: 'add-product',
    loadComponent: () =>
      import('./features/add-product/add-product.page').then((m) => m.AddProductPage),
  },
];