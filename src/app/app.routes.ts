import { Routes } from '@angular/router';
import { Login } from './pages/login/login';
import { Templates } from './pages/templates/templates';

export const routes: Routes = [
  { path: '', component: Login },
  { path: 'templates', component: Templates },
];
