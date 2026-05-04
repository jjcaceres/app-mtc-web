import { Routes } from '@angular/router';
import { PageNotFoundComponent } from './core/errros/page-not-found/page-not-found.component';

export const routes: Routes = [
  {
    path: 'login',
    loadComponent: () =>
      import('../app/auth/login-fony/login-fony.component').then((m) => m.LoginFonyComponent),
  },
   {
    path: 'home',
    loadChildren: () => import('../app/features/features.routes').then(m => m.FEATURES_ROUTES)
  },
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full',
  },

  {
    path: '**',
    component: PageNotFoundComponent
  },
];
