import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BankingApiService } from '../services/banking-api.service';
import { Account, Transaction } from '../interfaces/banking-api.interface';

@Component({
  selector: 'app-account-display',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="account-display-card">
      <h3>{{ title }}</h3>
      
      <div *ngIf="loading" class="loading-state">
        <div class="spinner"></div>
        <p>Loading account data...</p>
      </div>
      
      <div *ngIf="error && !loading" class="error-state">
        <p>{{ error }}</p>
        <button (click)="loadAccountData()" class="retry-btn">Retry</button>
      </div>
      
      <div *ngIf="!loading && !error" class="account-summary">
        <div *ngFor="let account of accounts" class="account-item">
          <span class="account-label">{{ account.accountName }}</span>
          <span class="account-balance" [class.negative]="account.balance < 0">
            {{ formatCurrency(account.balance) }}
          </span>
        </div>
        
        <div *ngIf="transactions.length > 0" class="recent-transactions">
          <h4>Recent Transactions</h4>
          <div *ngFor="let transaction of transactions" class="transaction">
            <span class="transaction-desc">{{ transaction.description }}</span>
            <span [ngClass]="transaction.type === 'credit' ? 'credit' : 'debit'">
              {{ formatTransactionAmount(transaction.amount) }}
            </span>
          </div>
        </div>
        
        <div *ngIf="transactions.length === 0 && accounts.length > 0" class="no-transactions">
          <p>No recent transactions</p>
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
    
    .loading-state {
      text-align: center;
      padding: 2rem 0;
    }
    
    .spinner {
      width: 32px;
      height: 32px;
      border: 3px solid #f3f3f3;
      border-top: 3px solid var(--theme-primary, #667eea);
      border-radius: 50%;
      animation: spin 1s linear infinite;
      margin: 0 auto 1rem;
    }
    
    @keyframes spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }
    
    .error-state {
      text-align: center;
      padding: 1rem;
      background: var(--theme-error, #e74c3c);
      color: white;
      border-radius: 6px;
      margin-bottom: 1rem;
    }
    
    .retry-btn {
      background: white;
      color: var(--theme-error, #e74c3c);
      border: none;
      padding: 0.5rem 1rem;
      border-radius: 4px;
      cursor: pointer;
      font-weight: 500;
      margin-top: 0.5rem;
    }
    
    .retry-btn:hover {
      background: #f8f9fa;
    }
    
    .account-balance.negative {
      color: var(--theme-error, #e74c3c);
    }
    
    .transaction-desc {
      font-weight: var(--font-weight-medium, 500);
    }
    
    .no-transactions {
      text-align: center;
      padding: 1rem;
      color: var(--theme-on-surface, #7f8c8d);
      font-style: italic;
    }
  `]
})
export class AccountDisplayComponent implements OnInit {
  title = 'Account Overview';
  accounts: Account[] = [];
  transactions: Transaction[] = [];
  loading = true;
  error: string | null = null;

  constructor(private bankingApi: BankingApiService) {}

  ngOnInit() {
    this.loadAccountData();
  }

  loadAccountData() {
    this.loading = true;
    this.error = null;

    this.bankingApi.getAccounts().subscribe({
      next: (accounts) => {
        this.accounts = accounts;
        console.log('Loaded accounts:', accounts);
        
        if (accounts.length > 0) {
          this.loadTransactions(accounts[0].id);
        } else {
          this.loading = false;
        }
      },
      error: (err) => {
        console.error('Failed to load accounts:', err);
        this.error = 'Failed to load account data. Please try again.';
        this.loading = false;
      }
    });
  }

  private loadTransactions(accountId: string) {
    this.bankingApi.getRecentTransactions(accountId, 4).subscribe({
      next: (transactions) => {
        this.transactions = transactions;
        console.log('Loaded transactions:', transactions);
        this.loading = false;
      },
      error: (err) => {
        console.error('Failed to load transactions:', err);
        this.transactions = [];
        this.loading = false;
      }
    });
  }

  formatCurrency(amount: number): string {
    const prefix = amount >= 0 ? '$' : '-$';
    return prefix + Math.abs(amount).toLocaleString('en-US', { 
      minimumFractionDigits: 2, 
      maximumFractionDigits: 2 
    });
  }

  formatTransactionAmount(amount: number): string {
    const prefix = amount >= 0 ? '+$' : '-$';
    return prefix + Math.abs(amount).toFixed(2);
  }
}