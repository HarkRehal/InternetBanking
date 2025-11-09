import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';
import { LayoutConfigService } from '../services/layout-config.service';
import { AuthService, User } from '../services/auth.service';
import { LandingPageConfig, ComponentSlot } from '../interfaces/layout-config.interface';
import { AccountDisplayComponent } from '../components/account-display.component';
import { LoanDisplayComponent } from '../components/loan-display.component';
import { TransfersComponent } from '../components/transfers.component';

@Component({
  selector: 'app-landing-page',
  standalone: true,
  imports: [
    CommonModule,
    AccountDisplayComponent,
    LoanDisplayComponent,
    TransfersComponent
  ],
  template: `
    <div class="landing-page">
      <!-- Top Navigation Bar -->
      <nav class="top-nav">
        <div class="nav-content">
          <div class="nav-brand">
            <h2>Bank Lite Dashboard</h2>
          </div>
          <div class="nav-user" *ngIf="currentUser$ | async as user">
            <span class="user-welcome">Welcome, {{ user.fullName }}</span>
            <button class="logout-btn" (click)="logout()">
              <span class="logout-icon">↪</span>
              Logout
            </button>
          </div>
        </div>
      </nav>

      <ng-container *ngIf="config$ | async as config">
        <!-- Full-width header when enabled -->
        <header class="page-header full-width-header" *ngIf="config.branding.useFullWidthHeader">
          <div class="full-width-logo">
            <img [src]="config.branding.logoUrl" [alt]="config.branding.logoAlt" class="full-width-image">
          </div>
        </header>
        
        <!-- Regular header when full-width is disabled -->
        <header class="page-header regular-header" *ngIf="!config.branding.useFullWidthHeader">
          <div class="header-content">
            <div class="bank-logo" *ngIf="config.branding.logoUrl">
              <img [src]="config.branding.logoUrl" [alt]="config.branding.logoAlt" class="logo-image">
            </div>
            <div class="header-text">
              <h1>{{ config.branding.bankName }} Dashboard</h1>
              <p class="welcome-text">{{ config.branding.welcomeMessage }}</p>
              <p class="tagline">{{ config.branding.tagline }}</p>
            </div>
          </div>
        </header>
      </ng-container>
      
      <div class="component-grid" *ngIf="config$ | async as config">
        <div 
          class="component-slot" 
          *ngFor="let slot of getEnabledSlots(config)"
          [attr.data-position]="slot.position">
          
          <div class="slot-header">
            <h2>{{ slot.title }}</h2>
          </div>
          
          <div class="slot-content">
            <app-account-display *ngIf="slot.component === 'account-display'"></app-account-display>
            <app-loan-display *ngIf="slot.component === 'loan-display'"></app-loan-display>
            <app-transfers *ngIf="slot.component === 'transfers'"></app-transfers>
          </div>
        </div>
      </div>
      
      <div class="loading-message" *ngIf="!(config$ | async)">
        <p>Loading dashboard...</p>
      </div>
    </div>
  `,
  styles: [`
    .landing-page {
      min-height: 100vh;
      background: var(--theme-gradient, linear-gradient(135deg, #667eea 0%, #764ba2 100%));
      font-family: var(--font-family, 'Inter, sans-serif');
    }

    /* Top Navigation Styles */
    .top-nav {
      background: rgba(255, 255, 255, 0.95);
      backdrop-filter: blur(10px);
      border-bottom: 1px solid rgba(255, 255, 255, 0.2);
      padding: 0;
      position: sticky;
      top: 0;
      z-index: 100;
      box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
    }

    .nav-content {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 15px 20px;
      max-width: 1200px;
      margin: 0 auto;
    }

    .nav-brand h2 {
      margin: 0;
      color: #333;
      font-size: 1.5rem;
      font-weight: 600;
    }

    .nav-user {
      display: flex;
      align-items: center;
      gap: 15px;
    }

    .user-welcome {
      color: #666;
      font-weight: 500;
    }

    .logout-btn {
      display: flex;
      align-items: center;
      gap: 5px;
      padding: 8px 16px;
      background: #dc3545;
      color: white;
      border: none;
      border-radius: 6px;
      cursor: pointer;
      font-weight: 500;
      transition: all 0.2s ease;
    }

    .logout-btn:hover {
      background: #c82333;
      transform: translateY(-1px);
    }

    .logout-icon {
      font-size: 1.1em;
    }
    
    /* Full-width header styles */
    .full-width-header {
      width: 100%;
      margin: 0;
      padding: 0;
      overflow: hidden;
      position: relative;
    }
    
    .full-width-logo {
      width: 100%;
      display: block;
    }
    
    .full-width-image {
      width: 100%;
      height: 220px;
      object-fit: cover;
      object-position: center;
      display: block;
    }
    
    /* Regular header styles */
    .regular-header {
      text-align: center;
      margin-bottom: 30px;
      color: white;
      padding: 20px;
    }
    
    .header-content {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 15px;
    }
    
    .bank-logo {
      display: flex;
      justify-content: center;
    }
    
    .logo-image {
      height: 60px;
      width: auto;
      max-width: 200px;
    }
    
    .header-text {
      text-align: center;
    }
    
    .regular-header h1 {
      font-size: var(--font-size-xlarge, 2.5rem);
      margin: 0 0 10px 0;
      font-weight: var(--font-weight-light, 300);
      font-family: var(--heading-font, 'Inter Tight, sans-serif');
    }
    
    .welcome-text {
      font-size: var(--font-size-large, 1.25rem);
      opacity: 0.95;
      margin: 0 0 5px 0;
      font-weight: var(--font-weight-medium, 500);
    }
    
    .tagline {
      font-size: var(--font-size-medium, 1rem);
      opacity: 0.8;
      margin: 0;
      font-weight: var(--font-weight-normal, 400);
    }
    
    .component-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
      gap: 20px;
      max-width: 1200px;
      margin: 0 auto;
      padding: 20px;
    }
    
    .component-slot {
      background: rgba(255, 255, 255, 0.1);
      border-radius: 12px;
      padding: 15px;
      backdrop-filter: blur(10px);
      border: 1px solid rgba(255, 255, 255, 0.2);
      transition: transform 0.3s ease, box-shadow 0.3s ease;
    }
    
    .component-slot:hover {
      transform: translateY(-5px);
      box-shadow: 0 10px 25px rgba(0,0,0,0.2);
    }
    
    .slot-header {
      margin-bottom: 15px;
    }
    
    .slot-header h2 {
      color: white;
      margin: 0;
      font-size: var(--font-size-large, 1.25rem);
      font-weight: var(--font-weight-medium, 500);
      font-family: var(--heading-font, 'Inter Tight, sans-serif');
    }
    
    .slot-content {
      border-radius: 8px;
      overflow: hidden;
    }
    
    .loading-message {
      text-align: center;
      color: white;
      font-size: var(--font-size-large, 1.25rem);
      margin-top: 50px;
      font-family: var(--font-family, 'Inter, sans-serif');
      padding: 20px;
    }
    
    @media (max-width: 768px) {
      .component-grid {
        grid-template-columns: 1fr;
        padding: 15px;
      }
      
      .regular-header h1 {
        font-size: calc(var(--font-size-xlarge, 2.5rem) * 0.8);
      }
      
      .regular-header {
        padding: 15px;
      }
      
      .header-content {
        gap: 10px;
      }
      
      .logo-image {
        height: 50px;
      }
      
      .full-width-image {
        height: 180px;
      }
    }
    
    @media (max-width: 480px) {
      .full-width-image {
        height: 140px;
      }
      
      .component-grid {
        padding: 10px;
        gap: 15px;
      }
    }
  `]
})
export class LandingPageComponent implements OnInit {
  config$: Observable<LandingPageConfig | null>;
  currentUser$: Observable<User | null>;

  constructor(
    private layoutConfigService: LayoutConfigService,
    private authService: AuthService,
    private router: Router
  ) {
    this.config$ = this.layoutConfigService.getConfig();
    this.currentUser$ = this.authService.currentUser$;
  }

  ngOnInit(): void {
    // Configuration is automatically loaded by the service
  }

  getEnabledSlots(config: LandingPageConfig): ComponentSlot[] {
    return config.landingPageLayout.slots
      .filter(slot => slot.enabled)
      .sort((a, b) => a.position - b.position);
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}