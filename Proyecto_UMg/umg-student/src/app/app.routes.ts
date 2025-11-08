import { Routes } from '@angular/router';
import { AuthGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', loadComponent: () => import('./pages/login/login.page').then(m => m.LoginPage) },
  { path: 'courses', canActivate: [AuthGuard], loadComponent: () => import('./pages/courses/courses.page').then(m => m.CoursesPage) },
  { path: 'course/:id', canActivate: [AuthGuard], loadComponent: () => import('./pages/course-detail/course-detail.page').then(m => m.CourseDetailPage) },
  { path: 'profile', canActivate: [AuthGuard], loadComponent: () => import('./pages/profile/profile.page').then(m => m.ProfilePage) },
  { path: '**', redirectTo: 'login' }
];
