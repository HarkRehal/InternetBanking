import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of, throwError } from 'rxjs';
import { delay, map, catchError } from 'rxjs/operators';
import { Account, Transaction, ApiResponse } from '../interfaces/banking-api.interface';

@Injectable({
  providedIn: 'root'
})
export class BankingApiService {
  private readonly baseUrl = 'http://localhost:3000/api';
  private readonly useMockData = true; // Toggle between mock and real API

  constructor(private http: HttpClient) {}

  // Account Operations
  getAccounts(): Observable<Account[]> {
    if (this.useMockData) {
      return this.getMockAccounts();
    }
    
    return this.http.get<ApiResponse<Account[]>>(`${this.baseUrl}/accounts`).pipe(
      map(response => response.data),
      catchError(this.handleError)
    );
  }

  getAccountById(accountId: string): Observable<Account | null> {
    if (this.useMockData) {
      return this.getMockAccounts().pipe(
        map(accounts => accounts.find(acc => acc.id === accountId) || null)
      );
    }
    
    return this.http.get<ApiResponse<Account>>(`${this.baseUrl}/accounts/${accountId}`).pipe(
      map(response => response.data),
      catchError(this.handleError)
    );
  }

  // Transaction Operations
  getRecentTransactions(accountId?: string, limit: number = 5): Observable<Transaction[]> {
    if (this.useMockData) {
      return this.getMockTransactions(accountId, limit);
    }
    
    const params = new URLSearchParams();
    if (accountId) params.set('accountId', accountId);
    params.set('limit', limit.toString());
    
    return this.http.get<ApiResponse<Transaction[]>>(`${this.baseUrl}/transactions?${params}`).pipe(
      map(response => response.data),
      catchError(this.handleError)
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

  private handleError(error: any): Observable<never> {
    console.error('Banking API Error:', error);
    return throwError(() => new Error('Failed to fetch data from banking API'));
  }

  // Configuration methods
  setApiBaseUrl(url: string): void {
    // Update base URL for different environments
  }

  toggleMockData(useMock: boolean): void {
    // Toggle between mock and real API data
  }
}