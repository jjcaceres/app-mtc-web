import { Routes } from '@angular/router';
import { PublicComponent } from './public.component';

export const PUBLIC_ROUTES: Routes = [
  {
    path: '',
    component: PublicComponent,
    children: [
      {
        path: 'escuelas',
        loadComponent: () =>
          import('./consulta/escuelas/escuelas-consulta.component').then(
            (m) => m.EscuelasConsultaComponent,
          ),
      },
      {
        path: 'centros-medicos',
        loadComponent: () =>
          import('./consulta/centros-medicos/centros-medicos-consulta.component').then(
            (m) => m.CentrosMedicosConsultaComponent,
          ),
      },
      { path: '', redirectTo: 'escuelas', pathMatch: 'full' },
    ],
  },
];
