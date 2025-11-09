export interface Account {
  id: string;
  accountNumber: string;
  accountType: 'checking' | 'savings' | 'credit' | 'investment';
  accountName: string;
  balance: number;
  currency: string;
  isActive: boolean;
  lastUpdated: Date;
}

export interface Transaction {
  id: string;
  accountId: string;
  amount: number;
  type: 'debit' | 'credit';
  description: string;
  category: string;
  date: Date;
  balance: number;
  merchantName?: string;
  location?: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  error?: string;
}