import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="login-container">
      <div class="login-card">
        <div class="login-header">
          <img src="/assets/images/bank-logo.svg" alt="Bank Logo" class="logo">
          <h1>Bank Lite</h1>
          <p class="welcome-text">Welcome back! Please sign in to your account.</p>
        </div>

        <form (ngSubmit)="onLogin()" #loginForm="ngForm" class="login-form">
          <div class="form-group">
            <label for="username">Username</label>
            <input
              type="text"
              id="username"
              name="username"
              [(ngModel)]="credentials.username"
              required
              minlength="3"
              placeholder="Enter your username"
              class="form-control"
              [class.error]="usernameField.invalid && usernameField.touched"
              #usernameField="ngModel"
              autocomplete="username">
            <div *ngIf="usernameField.invalid && usernameField.touched" class="error-message">
              <span *ngIf="usernameField.errors?.['required']">Username is required</span>
              <span *ngIf="usernameField.errors?.['minlength']">Username must be at least 3 characters</span>
            </div>
          </div>

          <div class="form-group">
            <label for="password">Password</label>
            <div class="password-input-container">
              <input
                [type]="showPassword ? 'text' : 'password'"
                id="password"
                name="password"
                [(ngModel)]="credentials.password"
                required
                minlength="6"
                placeholder="Enter your password"
                class="form-control"
                [class.error]="passwordField.invalid && passwordField.touched"
                #passwordField="ngModel"
                autocomplete="current-password">
              <button
                type="button"
                class="password-toggle"
                (click)="togglePasswordVisibility()"
                [attr.aria-label]="showPassword ? 'Hide password' : 'Show password'">
                {{ showPassword ? '👁️' : '👁️‍🗨️' }}
              </button>
            </div>
            <div *ngIf="passwordField.invalid && passwordField.touched" class="error-message">
              <span *ngIf="passwordField.errors?.['required']">Password is required</span>
              <span *ngIf="passwordField.errors?.['minlength']">Password must be at least 6 characters</span>
            </div>
          </div>

          <div class="form-options">
            <label class="checkbox-container">
              <input type="checkbox" [(ngModel)]="rememberMe" name="rememberMe">
              <span class="checkmark"></span>
              Remember me
            </label>
            <a href="#" class="forgot-password" (click)="onForgotPassword($event)">
              Forgot Password?
            </a>
          </div>

          <div *ngIf="errorMessage" class="login-error">
            {{ errorMessage }}
          </div>

          <button
            type="submit"
            class="login-btn"
            [disabled]="loginForm.invalid || isLoading"
            [class.loading]="isLoading">
            <span *ngIf="!isLoading">Sign In</span>
            <span *ngIf="isLoading">
              <div class="spinner"></div>
              Signing In...
            </span>
          </button>
        </form>

        <div class="login-footer">
          <p>Don't have an account? <a href="#" (click)="onSignUp($event)">Sign Up</a></p>
          <div class="demo-credentials">
            <p class="demo-title">Demo Credentials:</p>
            <p><strong>Username:</strong> demo</p>
            <p><strong>Password:</strong> password123</p>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .login-container {
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      padding: 1rem;
      font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
    }

    .login-card {
      background: white;
      border-radius: 16px;
      box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
      width: 100%;
      max-width: 400px;
      padding: 2.5rem;
      text-align: center;
    }

    .login-header {
      margin-bottom: 2rem;
    }

    .logo {
      height: 48px;
      width: auto;
      margin-bottom: 1rem;
    }

    .login-header h1 {
      color: #2c3e50;
      font-size: 2rem;
      font-weight: 700;
      margin: 0 0 0.5rem 0;
    }

    .welcome-text {
      color: #7f8c8d;
      margin: 0;
      font-size: 0.95rem;
    }

    .login-form {
      text-align: left;
    }

    .form-group {
      margin-bottom: 1.5rem;
    }

    .form-group label {
      display: block;
      margin-bottom: 0.5rem;
      color: #2c3e50;
      font-weight: 500;
      font-size: 0.9rem;
    }

    .form-control {
      width: 100%;
      padding: 0.875rem 1rem;
      border: 2px solid #e9ecef;
      border-radius: 8px;
      font-size: 1rem;
      transition: border-color 0.3s ease, box-shadow 0.3s ease;
      box-sizing: border-box;
    }

    .form-control:focus {
      outline: none;
      border-color: #667eea;
      box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
    }

    .form-control.error {
      border-color: #e74c3c;
    }

    .password-input-container {
      position: relative;
    }

    .password-toggle {
      position: absolute;
      right: 12px;
      top: 50%;
      transform: translateY(-50%);
      background: none;
      border: none;
      cursor: pointer;
      font-size: 1.2rem;
      color: #7f8c8d;
      padding: 4px;
    }

    .password-toggle:hover {
      color: #2c3e50;
    }

    .error-message {
      color: #e74c3c;
      font-size: 0.8rem;
      margin-top: 0.25rem;
    }

    .form-options {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 1.5rem;
      font-size: 0.9rem;
    }

    .checkbox-container {
      display: flex;
      align-items: center;
      cursor: pointer;
      color: #2c3e50;
    }

    .checkbox-container input {
      margin-right: 0.5rem;
    }

    .forgot-password {
      color: #667eea;
      text-decoration: none;
      font-weight: 500;
    }

    .forgot-password:hover {
      text-decoration: underline;
    }

    .login-error {
      background: #fee;
      color: #e74c3c;
      padding: 0.875rem;
      border-radius: 6px;
      margin-bottom: 1rem;
      font-size: 0.9rem;
      border: 1px solid #fcc;
    }

    .login-btn {
      width: 100%;
      padding: 1rem;
      background: #667eea;
      color: white;
      border: none;
      border-radius: 8px;
      font-size: 1rem;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.3s ease;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 0.5rem;
    }

    .login-btn:hover:not(:disabled) {
      background: #5a67d8;
      transform: translateY(-1px);
    }

    .login-btn:disabled {
      background: #cbd5e0;
      cursor: not-allowed;
      transform: none;
    }

    .login-btn.loading {
      background: #a0aec0;
    }

    .spinner {
      width: 16px;
      height: 16px;
      border: 2px solid transparent;
      border-top: 2px solid white;
      border-radius: 50%;
      animation: spin 1s linear infinite;
    }

    @keyframes spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }

    .login-footer {
      margin-top: 2rem;
      padding-top: 1.5rem;
      border-top: 1px solid #e9ecef;
      text-align: center;
    }

    .login-footer p {
      margin: 0.5rem 0;
      color: #7f8c8d;
      font-size: 0.9rem;
    }

    .login-footer a {
      color: #667eea;
      text-decoration: none;
      font-weight: 600;
    }

    .login-footer a:hover {
      text-decoration: underline;
    }

    .demo-credentials {
      background: #f8f9fa;
      padding: 1rem;
      border-radius: 8px;
      margin-top: 1rem;
      text-align: left;
    }

    .demo-title {
      font-weight: 600;
      color: #2c3e50;
      margin-bottom: 0.5rem;
    }

    .demo-credentials p {
      margin: 0.25rem 0;
      font-size: 0.85rem;
    }

    @media (max-width: 480px) {
      .login-card {
        padding: 2rem 1.5rem;
        margin: 1rem;
      }

      .login-header h1 {
        font-size: 1.75rem;
      }
    }
  `]
})
export class LoginComponent {
  credentials = {
    username: '',
    password: ''
  };

  showPassword = false;
  rememberMe = false;
  isLoading = false;
  errorMessage = '';

  // Demo credentials for testing
  private readonly DEMO_CREDENTIALS = {
    username: 'demo',
    password: 'password123'
  };

  constructor(
    private router: Router,
    private authService: AuthService
  ) {}

  async onLogin() {
    if (this.isLoading) return;

    this.isLoading = true;
    this.errorMessage = '';

    try {
      const success = await this.authService.login(
        this.credentials.username, 
        this.credentials.password, 
        this.rememberMe
      );

      if (success) {
        console.log('Login successful');
        // Navigate to dashboard
        this.router.navigate(['/dashboard']);
      } else {
        this.errorMessage = 'Invalid username or password. Please try again.';
      }
    } catch (error) {
      this.errorMessage = 'An error occurred during login. Please try again.';
      console.error('Login error:', error);
    }
    
    this.isLoading = false;
  }

  togglePasswordVisibility() {
    this.showPassword = !this.showPassword;
  }

  onForgotPassword(event: Event) {
    event.preventDefault();
    // In a real app, navigate to forgot password page
    alert('Forgot password functionality would be implemented here.');
  }

  onSignUp(event: Event) {
    event.preventDefault();
    // In a real app, navigate to sign up page
    alert('Sign up functionality would be implemented here.');
  }
}