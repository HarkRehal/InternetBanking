import { Component } from '@angular/core';

@Component({
  selector: 'app-loan-display',
  standalone: true,
  template: `
    <div class="loan-display-card">
      <h3>{{ title }}</h3>
      <div class="loan-summary">
        <div class="loan-item">
          <span class="loan-label">Home Loan</span>
          <span class="loan-balance">$245,750.00</span>
        </div>
        <div class="loan-details">
          <div class="detail-row">
            <span>Monthly Payment:</span>
            <span class="amount">$1,250.00</span>
          </div>
          <div class="detail-row">
            <span>Next Due Date:</span>
            <span>Nov 15, 2024</span>
          </div>
          <div class="detail-row">
            <span>Interest Rate:</span>
            <span>3.75%</span>
          </div>
        </div>
        <button class="pay-button">Make Payment</button>
      </div>
    </div>
  `,
  styles: [`
    .loan-display-card {
      background: var(--theme-surface, white);
      border-radius: 8px;
      padding: 20px;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
      height: 300px;
      font-family: var(--font-family, 'Inter, sans-serif');
    }
    
    .loan-display-card h3 {
      margin: 0 0 15px 0;
      color: var(--theme-on-surface, #2c3e50);
      font-size: var(--font-size-large, 1.25rem);
      font-weight: var(--font-weight-medium, 500);
      font-family: var(--heading-font, 'Inter Tight, sans-serif');
    }
    
    .loan-item {
      display: flex;
      justify-content: space-between;
      margin-bottom: 15px;
      padding: 10px 0;
      border-bottom: 2px solid var(--theme-background, #e8f4f8);
    }
    
    .loan-label {
      color: var(--theme-on-surface, #7f8c8d);
      font-weight: var(--font-weight-medium, 500);
      font-size: var(--font-size-medium, 1rem);
    }
    
    .loan-balance {
      font-weight: var(--font-weight-bold, 700);
      color: var(--theme-warning, #e67e22);
      font-size: var(--font-size-large, 1.25rem);
    }
    
    .loan-details {
      margin-bottom: 20px;
    }
    
    .detail-row {
      display: flex;
      justify-content: space-between;
      margin-bottom: 8px;
      font-size: var(--font-size-small, 0.875rem);
    }
    
    .amount {
      font-weight: var(--font-weight-bold, 700);
      color: var(--theme-error, #e74c3c);
    }
    
    .pay-button {
      background-color: var(--theme-accent, #3498db);
      color: white;
      border: none;
      padding: 10px 20px;
      border-radius: 5px;
      cursor: pointer;
      font-weight: var(--font-weight-medium, 500);
      font-size: var(--font-size-medium, 1rem);
      width: 100%;
      transition: background-color 0.3s ease;
    }
    
    .pay-button:hover {
      filter: brightness(0.9);
    }
  `]
})
export class LoanDisplayComponent {
  title = 'Loan Information';
}