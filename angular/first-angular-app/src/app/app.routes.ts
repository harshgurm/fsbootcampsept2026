import { Routes } from '@angular/router';
import { Customer } from './customer/customer';

export const routes: Routes = [
  {
    path: 'customer',
    component: Customer,
  },
  {
    path: 'employee',
    loadComponent: () => import('./employee/employee').then((m) => m.Employee),
  },
  {
    path: 'employee/:id',
    loadComponent: () => import('./employee/employee').then((m) => m.Employee),
  },
  {
    path: 'student',
    loadComponent: () => import('./student/student').then((m) => m.Student),
  },
  {
    path: '',
    redirectTo: '/customer',
    pathMatch: 'full',
  },
  {
    path: '**',
    loadComponent: () => import('./not-found/not-found').then((m) => m.NotFound),
  },
];
