import { Routes } from '@angular/router';
import { LandingPageComponent } from './pages/landing-page.component';
import { LoginComponent } from './components/login.component';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: '/dashboard', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'dashboard', component: LandingPageComponent, canActivate: [authGuard] },
  { path: '**', redirectTo: '/login' }
];
