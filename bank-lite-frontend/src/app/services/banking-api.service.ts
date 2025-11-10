import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { delay, map, catchError } from 'rxjs/operators';
import { Account, Transaction, ApiResponse } from '../interfaces/banking-api.interface';

@Injectable({
  providedIn: 'root'
})
export class BankingApiService {
  private readonly baseUrl = 'http://localhost:4300/api';

  constructor(private http: HttpClient) {}

  // Account Operations
  getAccounts(): Observable<Account[]> {
    return this.http.get<ApiResponse<Account[]>>(`${this.baseUrl}/accounts`).pipe(
      map(response => response.data.map((account) => this.hydrateAccount(account))),
      catchError((error) => {
        console.warn('Falling back to mock accounts after API error:', error);
        return this.getMockAccounts();
      })
    );
  }

  getAccountById(accountId: string): Observable<Account | null> {
    return this.http.get<ApiResponse<Account>>(`${this.baseUrl}/accounts/${accountId}`).pipe(
      map(response => this.hydrateAccount(response.data)),
      catchError((error) => {
        console.warn(`Falling back to mock account ${accountId} after API error:`, error);
        return this.getMockAccounts().pipe(
          map((accounts) => accounts.find((acc) => acc.id === accountId) ?? null)
        );
      })
    );
  }

  // Transaction Operations
  getRecentTransactions(accountId?: string, limit: number = 5): Observable<Transaction[]> {
    const params = new URLSearchParams();
    if (accountId) params.set('accountId', accountId);
    params.set('limit', limit.toString());
    
    return this.http.get<ApiResponse<Transaction[]>>(`${this.baseUrl}/transactions?${params}`).pipe(
      map(response => response.data.map((transaction) => this.hydrateTransaction(transaction))),
      catchError((error) => {
        console.warn('Falling back to mock transactions after API error:', error);
        return this.getMockTransactions(accountId, limit);
      })
    );
  }

  // Mock Data Methods
  private getMockAccounts(): Observable<Account[]> {
    const mockAccounts: Account[] = [
      {
        id: 'acc-001',
        accountNumber: '****-1234',
        accountType: 'checking',
        accountName: 'Primary Checking',
        balance: 2450.75,
        currency: 'USD',
        isActive: true,
        lastUpdated: new Date()
      },
      {
        id: 'acc-002',
        accountNumber: '****-5678',
        accountType: 'savings',
        accountName: 'High Yield Savings',
        balance: 12890.32,
        currency: 'USD',
        isActive: true,
        lastUpdated: new Date()
      },
      {
        id: 'acc-003',
        accountNumber: '****-9012',
        accountType: 'credit',
        accountName: 'Rewards Credit Card',
        balance: -1205.45,
        currency: 'USD',
        isActive: true,
        lastUpdated: new Date()
      }
    ];

    return of(mockAccounts).pipe(delay(800)); // Simulate network delay
  }

  private getMockTransactions(accountId?: string, limit: number = 5): Observable<Transaction[]> {
    const allTransactions: Transaction[] = [
      {
        id: 'txn-001',
        accountId: 'acc-001',
        amount: -4.50,
        type: 'debit',
        description: 'Coffee Shop Purchase',
        category: 'Food & Dining',
        date: new Date('2024-11-07'),
        balance: 2450.75,
        merchantName: 'Blue Bottle Coffee',
        location: 'San Francisco, CA'
      },
      {
        id: 'txn-002',
        accountId: 'acc-001',
        amount: 2500.00,
        type: 'credit',
        description: 'Salary Deposit',
        category: 'Income',
        date: new Date('2024-11-05'),
        balance: 2455.25
      },
      {
        id: 'txn-003',
        accountId: 'acc-001',
        amount: -89.99,
        type: 'debit',
        description: 'Grocery Shopping',
        category: 'Groceries',
        date: new Date('2024-11-04'),
        balance: -44.75,
        merchantName: 'Whole Foods Market'
      }
    ];

    let filteredTransactions = allTransactions;
    if (accountId) {
      filteredTransactions = allTransactions.filter(txn => txn.accountId === accountId);
    }

    return of(filteredTransactions.slice(0, limit)).pipe(delay(600));
  }

  private hydrateAccount(account: Account): Account {
    return {
      ...account,
      lastUpdated: account.lastUpdated ? new Date(account.lastUpdated) : new Date()
    };
  }

  private hydrateTransaction(transaction: Transaction): Transaction {
    return {
      ...transaction,
      date: transaction.date ? new Date(transaction.date) : new Date()
    };
  }
}