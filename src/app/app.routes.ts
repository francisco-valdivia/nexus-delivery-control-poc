import { Routes } from '@angular/router';
import { HomeComponent } from './features/home/home.component';
import { DtDetailComponent } from './features/dt-detail/dt-detail.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'dts/:id', component: DtDetailComponent },
  { path: '**', redirectTo: '' }
];
