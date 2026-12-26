import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./features/dashboard/dashboard.component').then((m) => m.DashboardComponent)
  },
  {
    path: 'tasks',
    loadComponent: () => import('./features/tasks/tasks.component').then((m) => m.TasksComponent)
  },
  {
    path: 'architecture',
    loadComponent: () => import('./features/architecture/architecture.component').then((m) => m.ArchitectureComponent)
  },
  { path: '**', redirectTo: '' }
];
