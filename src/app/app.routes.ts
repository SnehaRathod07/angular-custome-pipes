import { Routes } from '@angular/router';
import { CustomPipe } from './custom-pipe/custom-pipe';

export const routes: Routes = [
  { path: '', redirectTo: 'custom-pipe', pathMatch: 'full' },
  { path: 'custom-pipe', component: CustomPipe }
];