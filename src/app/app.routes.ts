import { Routes } from '@angular/router';
import {CharList} from './components/core/char-list/char-list';
import {CharDetail} from './components/core/char-detail/char-detail';
import {ErrorPage} from './components/core/error-page/error-page';

export const routes: Routes = [
  {
    path: '',
    redirectTo: '/char/list',
    pathMatch: 'full',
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
