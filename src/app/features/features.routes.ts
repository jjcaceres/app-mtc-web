import { Routes } from '@angular/router';
import { FeaturesComponent } from './features.component';

export const FEATURES_ROUTES: Routes = [
  {
    path: '',
    component: FeaturesComponent,
    children: [
      {
        path: 'dashboard',
        loadComponent: () =>
          import('./dashboard/dashboard.component').then((m) => m.DashboardComponent),
      },

      {
        path: 'escuelas/listado',
        loadComponent: () =>
          import('./escuelas/components/escuela-listado/escuela-listado.component').then(
            (m) => m.EscuelaListadoComponent,
          ),
      },
      {
        path: 'escuelas/registro',
        loadComponent: () =>
          import('./escuelas/components/escuela-registro/escuela-registro.component').then(
            (m) => m.EscuelaRegistroComponent,
          ),
      },
      {
        path: 'escuelas/registro/:id',
        loadComponent: () =>
          import('./escuelas/components/escuela-registro/escuela-registro.component').then(
            (m) => m.EscuelaRegistroComponent,
          ),
      },

      {
        path: 'centros-medicos/listado',
        loadComponent: () =>
          import('./centros-medicos/components/centro-medico-listado/centro-medico-listado.component').then(
            (m) => m.CentroMedicoListadoComponent,
          ),
      },
      {
        path: 'centros-medicos/registro',
        loadComponent: () =>
          import('./centros-medicos/components/centro-medico-registro/centro-medico-registro.component').then(
            (m) => m.CentroMedicoRegistroComponent,
          ),
      },
      {
        path: 'centros-medicos/registro/:id',
        loadComponent: () =>
          import('./centros-medicos/components/centro-medico-registro/centro-medico-registro.component').then(
            (m) => m.CentroMedicoRegistroComponent,
          ),
      },

      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
    ],
  },
];
