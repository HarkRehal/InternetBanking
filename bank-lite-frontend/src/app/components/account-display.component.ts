import { Component } from '@angular/core';

@Component({
  selector: 'app-account-display',
  standalone: true,
  template: `
    <div class="account-display-card">
      <h3>{{ title }}</h3>
      <div class="account-summary">
        <div class="account-item">
          <span class="account-label">Checking Account</span>
          <span class="account-balance">$2,450.75</span>
        </div>
        <div class="account-item">
          <span class="account-label">Savings Account</span>
          <span class="account-balance">$12,890.32</span>
        </div>
        <div class="recent-transactions">
          <h4>Recent Transactions</h4>
          <div class="transaction">
            <span>Coffee Shop - Nov 7</span>
            <span class="debit">-$4.50</span>
          </div>
          <div class="transaction">
            <span>Salary Deposit - Nov 5</span>
            <span class="credit">+$2,500.00</span>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .account-display-card {
      background: var(--theme-surface, white);
      border-radius: 8px;
      padding: 20px;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
      height: 300px;
      font-family: var(--font-family, 'Inter, sans-serif');
    }
    
    .account-display-card h3 {
      margin: 0 0 15px 0;
      color: var(--theme-on-surface, #2c3e50);
      font-size: var(--font-size-large, 1.25rem);
      font-weight: var(--font-weight-medium, 500);
      font-family: var(--heading-font, 'Inter Tight, sans-serif');
    }
    
    .account-item {
      display: flex;
      justify-content: space-between;
      margin-bottom: 10px;
      padding: 8px 0;
      border-bottom: 1px solid var(--theme-background, #ecf0f1);
    }
    
    .account-label {
      color: var(--theme-on-surface, #7f8c8d);
      font-size: var(--font-size-medium, 1rem);
    }
    
    .account-balance {
      font-weight: var(--font-weight-bold, 700);
      color: var(--theme-success, #27ae60);
      font-size: var(--font-size-medium, 1rem);
    }
    
    .recent-transactions {
      margin-top: 15px;
    }
    
    .recent-transactions h4 {
      margin: 0 0 10px 0;
      color: var(--theme-on-surface, #34495e);
      font-size: var(--font-size-medium, 1rem);
      font-weight: var(--font-weight-medium, 500);
    }
    
    .transaction {
      display: flex;
      justify-content: space-between;
      margin-bottom: 5px;
      font-size: var(--font-size-small, 0.875rem);
    }
    
    .credit {
      color: var(--theme-success, #27ae60);
      font-weight: var(--font-weight-medium, 500);
    }
    
    .debit {
      color: var(--theme-error, #e74c3c);
      font-weight: var(--font-weight-medium, 500);
    }
  `]
})
export class AccountDisplayComponent {
  title = 'Account Overview';
}