import { Routes } from '@angular/router';

export const routes: Routes = [
    {path: '', loadComponent: () => import('./form-guardias/form-guardias').then(m => m.FormGuardiasComponent), pathMatch: 'full'},
    // {path: 'form-guardias', loadComponent: () => import('./form-guardias/form-guardias').then(m => m.FormGuardiasComponent)}
];
