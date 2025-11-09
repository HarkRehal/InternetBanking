import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-transfers',
  standalone: true,
  imports: [FormsModule],
  template: `
    <div class="transfers-card">
      <h3>{{ title }}</h3>
      <div class="transfer-form">
        <div class="form-group">
          <label>From Account:</label>
          <select [(ngModel)]="fromAccount" class="form-control">
            <option value="checking">Checking Account</option>
            <option value="savings">Savings Account</option>
          </select>
        </div>
        
        <div class="form-group">
          <label>To Account:</label>
          <input 
            type="text" 
            [(ngModel)]="toAccount" 
            placeholder="Account number or email"
            class="form-control">
        </div>
        
        <div class="form-group">
          <label>Amount:</label>
          <input 
            type="number" 
            [(ngModel)]="amount" 
            placeholder="0.00"
            class="form-control">
        </div>
        
        <button class="transfer-button" (click)="initiateTransfer()">
          Transfer Funds
        </button>
        
        <div class="quick-actions">
          <h4>Quick Actions</h4>
          <button class="quick-btn">Pay Bills</button>
          <button class="quick-btn">Send Money</button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .transfers-card {
      background: var(--theme-surface, white);
      border-radius: 8px;
      padding: 20px;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
      height: 300px;
      overflow-y: auto;
      font-family: var(--font-family, 'Inter, sans-serif');
    }
    
    .transfers-card h3 {
      margin: 0 0 15px 0;
      color: var(--theme-on-surface, #2c3e50);
      font-size: var(--font-size-large, 1.25rem);
      font-weight: var(--font-weight-medium, 500);
      font-family: var(--heading-font, 'Inter Tight, sans-serif');
    }
    
    .form-group {
      margin-bottom: 12px;
    }
    
    .form-group label {
      display: block;
      margin-bottom: 4px;
      color: var(--theme-on-surface, #7f8c8d);
      font-size: var(--font-size-small, 0.875rem);
      font-weight: var(--font-weight-medium, 500);
    }
    
    .form-control {
      width: 100%;
      padding: 8px;
      border: 1px solid var(--theme-background, #bdc3c7);
      border-radius: 4px;
      font-size: var(--font-size-small, 0.875rem);
      box-sizing: border-box;
      font-family: var(--font-family, 'Inter, sans-serif');
    }
    
    .form-control:focus {
      outline: none;
      border-color: var(--theme-accent, #3498db);
    }
    
    .transfer-button {
      background-color: var(--theme-success, #27ae60);
      color: white;
      border: none;
      padding: 10px 15px;
      border-radius: 5px;
      cursor: pointer;
      font-weight: var(--font-weight-medium, 500);
      font-size: var(--font-size-medium, 1rem);
      width: 100%;
      margin-bottom: 15px;
      transition: background-color 0.3s ease;
    }
    
    .transfer-button:hover {
      filter: brightness(0.9);
    }
    
    .quick-actions h4 {
      margin: 0 0 8px 0;
      color: var(--theme-on-surface, #34495e);
      font-size: var(--font-size-small, 0.875rem);
      font-weight: var(--font-weight-medium, 500);
    }
    
    .quick-btn {
      background-color: var(--theme-background, #ecf0f1);
      border: none;
      padding: 6px 12px;
      margin-right: 8px;
      margin-bottom: 5px;
      border-radius: 4px;
      cursor: pointer;
      font-size: var(--font-size-small, 0.875rem);
      transition: background-color 0.3s ease;
    }
    
    .quick-btn:hover {
      filter: brightness(0.9);
    }
  `]
})
export class TransfersComponent {
  title = 'Quick Transfer';
  fromAccount = 'checking';
  toAccount = '';
  amount = 0;

  initiateTransfer() {
    if (this.toAccount && this.amount > 0) {
      alert(`Transfer of $${this.amount} from ${this.fromAccount} to ${this.toAccount} initiated!`);
      // Reset form
      this.toAccount = '';
      this.amount = 0;
    } else {
      alert('Please fill in all fields with valid values.');
    }
  }
}