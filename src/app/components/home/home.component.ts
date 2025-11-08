/**
 * home.component.ts - Home Page Component
 * 
 * This component demonstrates:
 * - Simple component structure
 * - Basic data binding
 * - Component communication concepts
 */

import { Component, OnInit } from '@angular/core';

/**
 * Interface for feature cards displayed on home page
 */
interface FeatureCard {
  title: string;
  description: string;
  icon: string;
  route: string;
}

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {
  
  // Component properties
  welcomeMessage = 'Welcome to Angular Learning!';
  
  /**
   * Feature cards to display Angular concepts
   * 
   * This demonstrates:
   * - Array property with typed objects
   * - Object literal syntax
   * - Interface usage for type safety
   */
  features: FeatureCard[] = [
    {
      title: 'User Management',
      description: 'Learn about component communication, @Input/@Output decorators, and data flow between parent and child components.',
      icon: '👥',
      route: '/users'
    },
    {
      title: 'Todo Application',
      description: 'Explore services, dependency injection, reactive forms, and state management patterns.',
      icon: '📝',
      route: '/todos'
    },
    {
      title: 'Angular Router',
      description: 'Understand navigation, route parameters, guards, and lazy loading concepts.',
      icon: '🗺️',
      route: '/users'
    }
  ];
  
  constructor() {
    // Constructor is called before ngOnInit
    // Use for dependency injection, not initialization
    console.log('HomeComponent constructor called');
  }
  
  ngOnInit(): void {
    // Component initialization logic goes here
    console.log('HomeComponent initialized');
    console.log('Features loaded:', this.features.length);
  }
  
  /**
   * Method to handle feature card clicks
   * 
   * This demonstrates:
   * - Method parameters with types
   * - Event handling in components
   * - Template method calls
   */
  onFeatureClick(feature: FeatureCard): void {
    console.log(`Feature clicked: ${feature.title}`);
    // In a real app, you might navigate programmatically here
    // this.router.navigate([feature.route]);
  }
  
  /**
   * Method to get formatted description
   * 
   * Demonstrates:
   * - String manipulation in component methods
   * - Template method binding
   */
  getShortDescription(description: string): string {
    return description.length > 100 
      ? description.substring(0, 100) + '...' 
      : description;
  }
}