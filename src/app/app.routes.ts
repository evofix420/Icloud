import { Routes } from '@angular/router';
import { Login } from './componets/login/login';

export const routes: Routes = [
  { path: '', component: Login },
  { path: 'login', component: Login },
  { path: '**', redirectTo: '' }
];