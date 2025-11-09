import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface User {
  username: string;
  email?: string;
  fullName?: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private isLoggedInSubject = new BehaviorSubject<boolean>(this.hasValidSession());
  private currentUserSubject = new BehaviorSubject<User | null>(this.loadCurrentUser());

  public isLoggedIn$ = this.isLoggedInSubject.asObservable();
  public currentUser$ = this.currentUserSubject.asObservable();

  constructor() {
    // Check for existing session on service initialization
    this.checkSession();
  }

  // Check if user has a valid session
  private hasValidSession(): boolean {
    return localStorage.getItem('isLoggedIn') === 'true';
  }

  // Get current user from localStorage
  private loadCurrentUser(): User | null {
    const username = localStorage.getItem('username');
    if (username && this.hasValidSession()) {
      return {
        username: username,
        fullName: username === 'demo' ? 'Demo User' : username,
        email: username === 'demo' ? 'demo@banklite.com' : `${username}@banklite.com`
      };
    }
    return null;
  }

  // Check session validity
  private checkSession(): void {
    const isLoggedIn = this.hasValidSession();
    const user = this.loadCurrentUser();
    
    this.isLoggedInSubject.next(isLoggedIn);
    this.currentUserSubject.next(user);
  }

  // Login method
  login(username: string, password: string, rememberMe: boolean = false): Promise<boolean> {
    return new Promise((resolve) => {
      // Simulate API call delay
      setTimeout(() => {
        // Demo credentials validation
        if (username === 'demo' && password === 'password123') {
          // Store login state
          localStorage.setItem('isLoggedIn', 'true');
          localStorage.setItem('username', username);
          
          if (rememberMe) {
            localStorage.setItem('rememberMe', 'true');
          }

          // Update subjects
          const user: User = {
            username: username,
            fullName: 'Demo User',
            email: 'demo@banklite.com'
          };

          this.isLoggedInSubject.next(true);
          this.currentUserSubject.next(user);
          
          resolve(true);
        } else {
          resolve(false);
        }
      }, 1000);
    });
  }

  // Logout method
  logout(): void {
    // Clear localStorage
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('username');
    localStorage.removeItem('rememberMe');
    
    // Update subjects
    this.isLoggedInSubject.next(false);
    this.currentUserSubject.next(null);
  }

  // Get current login status
  isLoggedIn(): boolean {
    return this.isLoggedInSubject.value;
  }

  // Get current user
  getCurrentUser(): User | null {
    return this.currentUserSubject.value;
  }

  // Check if user should be remembered
  isRemembered(): boolean {
    return localStorage.getItem('rememberMe') === 'true';
  }
}