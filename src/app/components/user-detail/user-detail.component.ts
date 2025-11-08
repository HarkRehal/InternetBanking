/**
 * user-detail.component.ts - User Detail Component
 * 
 * This component demonstrates:
 * - @Input decorator for receiving data from parent
 * - @Output decorator and EventEmitter for sending events to parent
 * - Component communication patterns
 * - Form handling and validation
 * - OnChanges lifecycle hook for input changes
 */

import { Component, Input, Output, EventEmitter, OnChanges, SimpleChanges } from '@angular/core';
import { User } from '../user-list/user-list.component';

@Component({
  selector: 'app-user-detail',
  templateUrl: './user-detail.component.html',
  styleUrls: ['./user-detail.component.css']
})
export class UserDetailComponent implements OnChanges {
  
  /**
   * @Input() decorator - Receives data from parent component
   * 
   * The parent component binds to this property: [user]="selectedUser"
   * When the parent's selectedUser changes, this property updates automatically
   * The ! (definite assignment assertion) tells TypeScript this will be set
   */
  @Input() user!: User;
  
  /**
   * @Output() decorator - Sends events to parent component
   * 
   * EventEmitter is a generic type that specifies what data is emitted
   * The parent listens to this event: (close)="onUserDetailClose()"
   */
  @Output() close = new EventEmitter<void>();
  @Output() userUpdated = new EventEmitter<User>();
  
  // Component state for editing
  isEditing = false;
  editForm: User = {} as User;  // Type assertion for initialization
  
  /**
   * OnChanges Lifecycle Hook
   * 
   * Called whenever @Input properties change
   * This is where you can react to input changes and perform updates
   * 
   * @param changes - Object containing previous and current values
   */
  ngOnChanges(changes: SimpleChanges): void {
    console.log('UserDetailComponent input changed:', changes);
    
    // Check if the 'user' input changed
    if (changes['user'] && changes['user'].currentValue) {
      console.log('New user selected:', changes['user'].currentValue.name);
      // Reset editing state when user changes
      this.isEditing = false;
      // Initialize edit form with current user data
      this.resetEditForm();
    }
  }
  
  /**
   * Event handler to close the detail view
   * 
   * This method emits an event that the parent component listens to
   * Demonstrates child-to-parent communication
   */
  onClose(): void {
    console.log('Closing user detail');
    
    // Emit the close event - parent component will handle it
    // The emit() method triggers the parent's event handler
    this.close.emit();
  }
  
  /**
   * Toggle edit mode
   * 
   * Demonstrates local component state management
   */
  toggleEdit(): void {
    if (this.isEditing) {
      // Cancel editing - reset form
      this.resetEditForm();
    } else {
      // Start editing - copy current user data to form
      this.editForm = { ...this.user }; // Spread operator for shallow copy
    }
    
    this.isEditing = !this.isEditing;
    console.log('Edit mode:', this.isEditing);
  }
  
  /**
   * Save user changes
   * 
   * Demonstrates:
   * - Form validation
   * - Event emission with data
   * - Component state management
   */
  saveUser(): void {
    console.log('Saving user changes:', this.editForm);
    
    // Basic validation
    if (!this.editForm.name || !this.editForm.email) {
      alert('Name and email are required!');
      return;
    }
    
    // Email validation (basic)
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(this.editForm.email)) {
      alert('Please enter a valid email address!');
      return;
    }
    
    // Emit updated user data to parent
    // Parent component can then update the user in the service
    this.userUpdated.emit(this.editForm);
    
    // Update local user reference (for immediate UI update)
    this.user = { ...this.editForm };
    
    // Exit edit mode
    this.isEditing = false;
  }
  
  /**
   * Reset edit form to current user data
   * 
   * Private method for internal state management
   */
  private resetEditForm(): void {
    this.editForm = { ...this.user };
  }
  
  /**
   * Get user's full address as string
   * 
   * Demonstrates:
   * - Safe property access
   * - String manipulation
   * - Template method calls
   */
  getFullAddress(): string {
    if (!this.user.address) {
      return 'No address provided';
    }
    
    const { street, city, zipcode } = this.user.address;
    return `${street}, ${city} ${zipcode}`;
  }
  
  /**
   * Format phone number for display
   * 
   * Demonstrates string formatting methods
   */
  formatPhoneNumber(phone: string): string {
    if (!phone) return 'Not provided';
    
    // Simple phone formatting (assumes US format)
    const cleaned = phone.replace(/\D/g, ''); // Remove non-digits
    if (cleaned.length === 10) {
      return `(${cleaned.slice(0,3)}) ${cleaned.slice(3,6)}-${cleaned.slice(6)}`;
    }
    return phone; // Return original if not 10 digits
  }
}