/**
 * app.component.ts - Root Component
 * 
 * This is the root component of our Angular application.
 * It demonstrates key Angular concepts like:
 * - Component decorator and metadata
 * - TypeScript interfaces for type safety
 * - Component lifecycle hooks
 * - Data binding and event handling
 */

import { Component, OnInit, OnDestroy } from '@angular/core';

/**
 * Interface defining the structure of a navigation item
 * 
 * Interfaces in TypeScript provide type safety and better IDE support
 * They define the "shape" of objects - what properties they should have
 */
interface NavigationItem {
  label: string;    // Display text for the nav item
  route: string;    // Angular router path
  icon?: string;    // Optional icon class (CSS class name)
}

/**
 * @Component decorator marks this class as an Angular component
 * 
 * - selector: The HTML tag name that represents this component
 * - templateUrl: Path to the HTML template file
 * - styleUrls: Array of CSS files for component styling
 */
@Component({
  selector: 'app-root',                    // Used as <app-root></app-root> in HTML
  templateUrl: './app.component.html',     // Template defines the view
  styleUrls: ['./app.component.css']       // Styles are scoped to this component
})
export class AppComponent implements OnInit, OnDestroy {
  
  // Component Properties
  title = 'Angular Learning Project';
  currentYear = new Date().getFullYear();
  
  /**
   * Navigation menu items
   * 
   * This demonstrates:
   * - Using TypeScript interfaces for type safety
   * - Array property initialization
   * - Object literal syntax
   */
  navigationItems: NavigationItem[] = [
    { label: 'Home', route: '/', icon: 'home' },
    { label: 'Users', route: '/users', icon: 'users' },
    { label: 'Todos', route: '/todos', icon: 'tasks' },
    { label: 'Engineering Metrics', route: '/admin/metrics', icon: 'analytics' }
  ];
  
  // Property to track if mobile menu is open
  isMobileMenuOpen = false;
  
  /**
   * Component Lifecycle Hook: OnInit
   * 
   * ngOnInit runs after Angular initializes the component's properties
   * This is where you typically:
   * - Initialize component data
   * - Set up subscriptions
   * - Call services to fetch initial data
   */
  ngOnInit(): void {
    console.log('AppComponent initialized');
    console.log('Navigation items:', this.navigationItems);
  }
  
  /**
   * Component Lifecycle Hook: OnDestroy
   * 
   * ngOnDestroy runs just before Angular destroys the component
   * Use this to:
   * - Unsubscribe from observables
   * - Clear timers
   * - Clean up resources to prevent memory leaks
   */
  ngOnDestroy(): void {
    console.log('AppComponent destroyed');
    // In a real app, you'd unsubscribe from observables here
  }
  
  /**
   * Event Handler Method
   * 
   * This method responds to user interactions
   * Demonstrates:
   * - Method declaration in TypeScript
   * - Property manipulation
   * - Event handling in Angular
   */
  toggleMobileMenu(): void {
    this.isMobileMenuOpen = !this.isMobileMenuOpen;
    console.log('Mobile menu toggled:', this.isMobileMenuOpen);
  }
  
  /**
   * Method with parameter
   * 
   * Demonstrates:
   * - Method parameters with types
   * - String interpolation in template expressions
   * - Method called from template
   */
  getNavItemTitle(item: NavigationItem): string {
    return `Navigate to ${item.label} page`;
  }
}