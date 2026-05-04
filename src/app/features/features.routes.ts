import { Routes } from '@angular/router';
import { FeaturesComponent } from './features.component';
import { DashboardComponent } from './dashboard/dashboard.component';

export const FEATURES_ROUTES: Routes = [
  {
    path: '',
    component: FeaturesComponent,
    children: [
      {
        path: 'categorias/listado',
        loadComponent: () =>
          import('../features/categorias/components/categoria-listado/categoria-listado.component').then(
            (m) => m.CategoriaListadoComponent,
          ),
      },
      {
        path: 'categorias/registro',
        loadComponent: () =>
          import('../features/categorias/components/categoria-registro/categoria-registro.component').then(
            (m) => m.CategoriaRegistroComponent,
          ),
      },
      {
        path: 'categorias/registro/:id',
        loadComponent: () =>
          import('../features/categorias/components/categoria-registro/categoria-registro.component').then(
            (m) => m.CategoriaRegistroComponent,
          ),
      },

      {
        path: 'profile',
        loadComponent: () =>
          import('../features/usuarios/components/profile/profile.component').then(
            (m) => m.ProfileComponent,
          )
      },

      { path: 'dashboard', component: DashboardComponent },

      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
    ],
  },
];
