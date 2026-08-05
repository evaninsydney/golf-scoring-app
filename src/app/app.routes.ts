import { Routes } from '@angular/router';
import { Login } from './pages/login/login';
import { Dashboard } from './pages/dashboard/dashboard';
import { CourseManagement } from './pages/course-management/course-management';
import { PlayerDashboard } from './pages/player-dashboard/player-dashboard';
import { UserManagement } from './pages/user-management/user-management';

export const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: 'login', component: Login },
  { path: 'dashboard', component: Dashboard },
  { path: 'course-management', component: CourseManagement },
  { path: 'player-dashboard', component: PlayerDashboard },
  { path: 'user-management', component: UserManagement },
  { path: '**', component: Login },
];
