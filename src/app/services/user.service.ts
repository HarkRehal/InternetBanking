/**
 * user.service.ts - User Data Service
 * 
 * This service demonstrates:
 * - @Injectable decorator for dependency injection
 * - Singleton pattern (default in Angular)
 * - Observable patterns with RxJS
 * - HTTP simulation (mock data)
 * - Service-to-service communication
 * - Error handling in services
 */

import { Injectable } from '@angular/core';
import { Observable, of, throwError, BehaviorSubject } from 'rxjs';
import { delay, map, catchError } from 'rxjs/operators';
import { User } from '../components/user-list/user-list.component';

/**
 * @Injectable decorator marks this class as available for dependency injection
 * 
 * providedIn: 'root' makes this service a singleton at the root level
 * This means the same instance is shared across the entire application
 */
@Injectable({
  providedIn: 'root'
})
export class UserService {
  
  // Private property to store users (simulates database)
  private users: User[] = [
    {
      id: 1,
      name: 'John Doe',
      email: 'john.doe@example.com',
      phone: '(555) 123-4567',
      address: {
        street: '123 Main St',
        city: 'Springfield',
        zipcode: '12345'
      },
      company: 'Acme Corporation',
      isActive: true
    },
    {
      id: 2,
      name: 'Jane Smith',
      email: 'jane.smith@example.com',
      phone: '(555) 987-6543',
      address: {
        street: '456 Oak Ave',
        city: 'Springfield',
        zipcode: '12346'
      },
      company: 'Tech Solutions Inc',
      isActive: true
    },
    {
      id: 3,
      name: 'Bob Johnson',
      email: 'bob.johnson@example.com',
      phone: '(555) 555-0123',
      address: {
        street: '789 Pine Rd',
        city: 'Springfield',
        zipcode: '12347'
      },
      company: 'Digital Innovations',
      isActive: false
    }
  ];
  
  // BehaviorSubject for reactive programming
  // Allows components to subscribe to user list changes
  private usersSubject = new BehaviorSubject<User[]>(this.users);
  
  // Public observable that components can subscribe to
  public users$ = this.usersSubject.asObservable();
  
  // Counter for generating new IDs
  private nextId = 4;
  
  constructor() {
    console.log('UserService created (singleton)');
    // In a real app, you might inject HttpClient here
    // constructor(private http: HttpClient) { }
  }
  
  /**
   * Get all users
   * 
   * Returns an Observable to simulate async HTTP calls
   * In a real app, this would be: return this.http.get<User[]>('/api/users')
   * 
   * @returns Observable<User[]>
   */
  getUsers(): Observable<User[]> {
    console.log('UserService: Getting all users');
    
    // Simulate network delay and return observable
    return of(this.users).pipe(
      delay(500), // Simulate 500ms network delay
      map(users => {
        console.log(`UserService: Returning ${users.length} users`);
        return [...users]; // Return copy to prevent external mutation
      }),
      catchError(error => {
        console.error('UserService: Error getting users:', error);
        return throwError(() => new Error('Failed to load users'));
      })
    );
  }
  
  /**
   * Get user by ID
   * 
   * @param id - User ID
   * @returns Observable<User | null>
   */
  getUserById(id: number): Observable<User | null> {
    console.log(`UserService: Getting user with ID ${id}`);
    
    return of(this.users.find(user => user.id === id) || null).pipe(
      delay(300),
      catchError(error => {
        console.error(`UserService: Error getting user ${id}:`, error);
        return throwError(() => new Error(`Failed to load user ${id}`));
      })
    );
  }
  
  /**
   * Create new user
   * 
   * Demonstrates:
   * - Data mutation in services
   * - ID generation
   * - Reactive updates with BehaviorSubject
   * 
   * @param user - User data (without ID)
   * @returns Observable<User> - Created user with ID
   */
  createUser(user: Omit<User, 'id'>): Observable<User> {
    console.log('UserService: Creating new user:', user.name);
    
    // Create new user with generated ID
    const newUser: User = {
      ...user,
      id: this.nextId++
    };
    
    // Simulate network call
    return of(newUser).pipe(
      delay(800),
      map(createdUser => {
        // Add to local array
        this.users.push(createdUser);
        
        // Notify subscribers of the change
        this.usersSubject.next([...this.users]);
        
        console.log(`UserService: User created with ID ${createdUser.id}`);
        return createdUser;
      }),
      catchError(error => {
        console.error('UserService: Error creating user:', error);
        return throwError(() => new Error('Failed to create user'));
      })
    );
  }
  
  /**
   * Update existing user
   * 
   * @param user - Updated user data
   * @returns Observable<User>
   */
  updateUser(user: User): Observable<User> {
    console.log(`UserService: Updating user ${user.id}`);
    
    return of(user).pipe(
      delay(600),
      map(updatedUser => {
        // Find and update user in array
        const index = this.users.findIndex(u => u.id === updatedUser.id);
        if (index === -1) {
          throw new Error(`User ${updatedUser.id} not found`);
        }
        
        this.users[index] = { ...updatedUser };
        
        // Notify subscribers
        this.usersSubject.next([...this.users]);
        
        console.log(`UserService: User ${updatedUser.id} updated`);
        return this.users[index];
      }),
      catchError(error => {
        console.error(`UserService: Error updating user:`, error);
        return throwError(() => new Error('Failed to update user'));
      })
    );
  }
  
  /**
   * Delete user
   * 
   * @param id - User ID to delete
   * @returns Observable<boolean>
   */
  deleteUser(id: number): Observable<boolean> {
    console.log(`UserService: Deleting user ${id}`);
    
    return of(id).pipe(
      delay(400),
      map(userId => {
        const initialLength = this.users.length;
        this.users = this.users.filter(user => user.id !== userId);
        
        const wasDeleted = this.users.length < initialLength;
        
        if (wasDeleted) {
          // Notify subscribers
          this.usersSubject.next([...this.users]);
          console.log(`UserService: User ${userId} deleted`);
        } else {
          console.log(`UserService: User ${userId} not found for deletion`);
        }
        
        return wasDeleted;
      }),
      catchError(error => {
        console.error(`UserService: Error deleting user ${id}:`, error);
        return throwError(() => new Error('Failed to delete user'));
      })
    );
  }
  
  /**
   * Search users by name or email
   * 
   * Demonstrates filtering and search functionality
   * 
   * @param query - Search term
   * @returns Observable<User[]>
   */
  searchUsers(query: string): Observable<User[]> {
    console.log(`UserService: Searching users with query: "${query}"`);
    
    return of(query).pipe(
      delay(300),
      map(searchTerm => {
        if (!searchTerm.trim()) {
          return this.users;
        }
        
        const lowerQuery = searchTerm.toLowerCase();
        const results = this.users.filter(user => 
          user.name.toLowerCase().includes(lowerQuery) ||
          user.email.toLowerCase().includes(lowerQuery)
        );
        
        console.log(`UserService: Found ${results.length} users matching "${searchTerm}"`);
        return results;
      }),
      catchError(error => {
        console.error('UserService: Error searching users:', error);
        return throwError(() => new Error('Failed to search users'));
      })
    );
  }
}