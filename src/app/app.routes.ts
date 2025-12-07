import { Routes } from '@angular/router';
import {CharList} from './components/core/char-list/char-list';
import {CharDetail} from './components/core/char-detail/char-detail';
import {ErrorPage} from './components/core/error-page/error-page';
import {Home} from './components/core/home/home';

export const routes: Routes = [
  {
    path: '',
    redirectTo: '/home',
    pathMatch: 'full',
  },
  {
    path: 'home',
    component: Home,
  },
  {
    path: 'char/list',
    component: CharList,
  },
  {
    path: 'char/detail/:id',
    component: CharDetail,
  },
  {
    path: '**',
    component: ErrorPage,
  }
];
