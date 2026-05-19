import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Services } from './pages/services/services';
import { Schedule } from './pages/schedule/schedule';
import { Verification } from './pages/verification/verification';
import { Publish } from './pages/publish/publish';
import { WorkerDetail } from './pages/worker-detail/worker-detail';
import { Workers } from './pages/workers/workers';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'workers', component: Workers },
  { path: 'services', component: Services },
  { path: 'schedule', component: Schedule },
  { path: 'verification', component: Verification },
  { path: 'publish', component: Publish },
  { path: 'worker/:id', component: WorkerDetail },
  { path: '**', redirectTo: '' }
];
