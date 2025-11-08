/**
 * user-list.component.ts - User List Component
 * 
 * This component demonstrates:
 * - Parent-child component communication
 * - @Output decorator and EventEmitter
 * - Service injection and usage
 * - Component composition patterns
 */

import { Component, OnInit, OnDestroy } from '@angular/core';
import { Subscription } from 'rxjs';
import { UserService } from '../../services/user.service';

/**
 * User interface - defines the structure of user objects
 * 
 * TypeScript interfaces provide:
 * - Type safety at compile time
 * - Better IDE support with autocomplete
 * - Clear documentation of data structures
 */
export interface User {
  id: number;
  name: string;
  email: string;
  phone?: string;        // Optional property (?)
  address?: {           // Nested object type
    street: string;
    city: string;
    zipcode: string;
  };
  company?: string;
  isActive: boolean;
}

@Component({
  selector: 'app-user-list',
  templateUrl: './user-list.component.html',
  styleUrls: ['./user-list.component.css']
})
export class UserListComponent implements OnInit, OnDestroy {
  
  // Component state properties
  users: User[] = [];
  selectedUser: User | null = null;    // Union type: User object or null
  isLoading = false;
  errorMessage = '';
  
  // Subscription to manage memory leaks
  private userSubscription: Subscription = new Subscription();
  
  /**
   * Constructor - Dependency Injection
   * 
   * Angular's dependency injection system provides the UserService
   * The 'private' keyword creates a property and assigns the injected value
   */
  constructor(private userService: UserService) {
    console.log('UserListComponent constructor - service injected');
  }
  
  /**
   * OnInit Lifecycle Hook
   * 
   * Called after Angular initializes the component
   * Perfect place to load initial data
   */
  ngOnInit(): void {
    console.log('UserListComponent initialized');
    this.loadUsers();
  }
  
  /**
   * OnDestroy Lifecycle Hook
   * 
   * Called just before component is destroyed
   * Essential for cleanup to prevent memory leaks
   */
  ngOnDestroy(): void {
    console.log('UserListComponent destroyed');
    // Unsubscribe from all subscriptions to prevent memory leaks
    this.userSubscription.unsubscribe();
  }
  
  /**
   * Load users from service
   * 
   * Demonstrates:
   * - Service method calls
   * - Observable subscription patterns
   * - Error handling
   * - Loading state management
   */
  loadUsers(): void {
    this.isLoading = true;
    this.errorMessage = '';
    
    // Subscribe to the Observable returned by the service
    this.userSubscription.add(
      this.userService.getUsers().subscribe({
        // Success callback - called when data is received
        next: (users: User[]) => {
          console.log('Users loaded successfully:', users.length);
          this.users = users;
          this.isLoading = false;
        },
        // Error callback - called if something goes wrong
        error: (error) => {
          console.error('Error loading users:', error);
          this.errorMessage = 'Failed to load users. Please try again.';
          this.isLoading = false;
        }
      })
    );
  }
  
  /**
   * Event handler for user selection
   * 
   * This method is called from child component (UserDetailComponent)
   * Demonstrates parent-child communication via events
   */
  onUserSelected(user: User): void {
    console.log('User selected:', user.name);
    this.selectedUser = user;
  }
  
  /**
   * Event handler for user detail close
   * 
   * Called when user detail component wants to close
   * Shows how child components can communicate back to parent
   */
  onUserDetailClose(): void {
    console.log('User detail closed');
    this.selectedUser = null;
  }
  
  /**
   * Add new user
   * 
   * Demonstrates:
   * - Service method calls for data modification
   * - Optimistic UI updates
   * - Error handling for write operations
   */
  addNewUser(): void {
    const newUser: User = {
      id: 0, // Will be set by service
      name: 'New User',
      email: 'newuser@example.com',
      isActive: true
    };
    
    this.userService.createUser(newUser).subscribe({
      next: (createdUser) => {
        console.log('User created:', createdUser);
        this.users.push(createdUser);
      },
      error: (error) => {
        console.error('Error creating user:', error);
        this.errorMessage = 'Failed to create user.';
      }
    });
  }
  
  /**
   * Delete user
   * 
   * Demonstrates:
   * - Confirmation before destructive actions
   * - Array manipulation
   * - Service calls for deletion
   */
  deleteUser(userId: number): void {
    if (!confirm('Are you sure you want to delete this user?')) {
      return;
    }
    
    this.userService.deleteUser(userId).subscribe({
      next: () => {
        console.log('User deleted:', userId);
        // Remove user from local array
        this.users = this.users.filter(user => user.id !== userId);
        
        // Clear selection if deleted user was selected
        if (this.selectedUser && this.selectedUser.id === userId) {
          this.selectedUser = null;
        }
      },
      error: (error) => {
        console.error('Error deleting user:', error);
        this.errorMessage = 'Failed to delete user.';
      }
    });
  }
  
  /**
   * Refresh user list
   * 
   * Utility method to reload data
   */
  refreshUsers(): void {
    console.log('Refreshing user list');
    this.loadUsers();
  }
  
  /**
   * TrackBy function for *ngFor performance optimization
   * 
   * Angular uses this function to track items in the list
   * When the list changes, Angular can identify which items are new/modified/deleted
   * This prevents unnecessary DOM manipulations
   * 
   * @param index - Index of the item in the array
   * @param user - The user object
   * @returns Unique identifier for the user
   */
  trackByUserId(index: number, user: User): number {
    return user.id;
  }
}