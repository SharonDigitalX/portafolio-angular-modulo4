import { Routes } from '@angular/router';
import { Inicio } from './pages/inicio/inicio';
import { Acceso } from './pages/acceso/acceso';
import { Panel } from './pages/panel/panel';
import { authGuard } from './core/auth.guard';

export const routes: Routes = [
  { path: '', component: Inicio },
  { path: 'muro', loadChildren: () => import('./muro/muro.module').then((m) => m.MuroModule) },
  { path: 'acceso', component: Acceso },
  // Componente protegido por un Guard
  { path: 'panel', component: Panel, canActivate: [authGuard] },
  { path: '**', redirectTo: '' },
];
