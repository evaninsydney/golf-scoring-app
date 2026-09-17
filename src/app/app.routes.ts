import { Routes } from '@angular/router';
import { Login } from './pages/login/login';
import { Dashboard } from './pages/dashboard/dashboard';
import { CourseManagement } from './pages/course-management/course-management';
import { PlayerDashboard } from './pages/player-dashboard/player-dashboard';
import { UserManagement } from './pages/user-management/user-management';
import { ReportDashboard } from './pages/report-dashboard/report-dashboard';
import { CompetitionDashboard } from './pages/competition-dashboard/competition-dashboard';
import { Signup } from './pages/signup/signup';

export const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: 'login', component: Login },
  { path: 'signup', component: Signup },
  { path: 'dashboard', component: Dashboard },
  { path: 'course-management/add', component: CourseManagement },
  { path: 'course-management/edit', component: CourseManagement },
  { path: 'course-management/delete', component: CourseManagement },
  { path: 'player-dashboard/add', component: PlayerDashboard },
  { path: 'player-dashboard/edit', component: PlayerDashboard },
  { path: 'player-dashboard/disable', component: PlayerDashboard },
  { path: 'player-dashboard/delete', component: PlayerDashboard },
  { path: 'player-dashboard', component: PlayerDashboard },
  { path: 'user-management/add', component: UserManagement },
  { path: 'user-management/edit', component: UserManagement },
  { path: 'user-management/disable', component: UserManagement },
  { path: 'user-management/delete', component: UserManagement },
  { path: 'user-management/user', component: UserManagement },
  { path: 'user-management/role', component: UserManagement },
  { path: 'user-management', component: UserManagement },
  { path: 'competition-dashboard', component: CompetitionDashboard },
  { path: 'reports', component: ReportDashboard },
  { path: '**', component: Login },
];
