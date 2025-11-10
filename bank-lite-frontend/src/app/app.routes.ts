import { Routes } from '@angular/router';
import { LandingPageComponent } from './pages/landing-page.component';
import { EngineeringMetricsComponent } from './pages/engineering-metrics.component';
import { LoginComponent } from './components/login.component';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'dashboard', component: LandingPageComponent, canActivate: [authGuard] },
  { path: 'admin/metrics', component: EngineeringMetricsComponent, canActivate: [authGuard] },
  { path: '**', redirectTo: '/login' }
];
