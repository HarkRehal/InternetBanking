export const accounts = [
  {
    id: 'acc-001',
    accountNumber: '****-1234',
    accountType: 'checking',
    accountName: 'Primary Checking',
    balance: 2450.75,
    currency: 'USD',
    isActive: true,
    lastUpdated: '2025-11-07T08:30:00.000Z'
  },
  {
    id: 'acc-002',
    accountNumber: '****-5678',
    accountType: 'savings',
    accountName: 'High Yield Savings',
    balance: 12890.32,
    currency: 'USD',
    isActive: true,
    lastUpdated: '2025-11-06T17:45:00.000Z'
  },
  {
    id: 'acc-003',
    accountNumber: '****-9012',
    accountType: 'credit',
    accountName: 'Rewards Credit Card',
    balance: -1205.45,
    currency: 'USD',
    isActive: true,
    lastUpdated: '2025-11-05T12:10:00.000Z'
  }
];

export const transactions = [
  {
    id: 'txn-001',
    accountId: 'acc-001',
    amount: -4.5,
    type: 'debit',
    description: 'Coffee Shop Purchase',
    category: 'Food & Dining',
    date: '2025-11-07T14:20:00.000Z',
    balance: 2446.25,
    merchantName: 'Blue Bottle Coffee',
    location: 'San Francisco, CA'
  },
  {
    id: 'txn-002',
    accountId: 'acc-001',
    amount: 2500,
    type: 'credit',
    description: 'Salary Deposit',
    category: 'Income',
    date: '2025-11-05T09:00:00.000Z',
    balance: 2450.75,
    merchantName: 'Bank Lite Payroll'
  },
  {
    id: 'txn-003',
    accountId: 'acc-001',
    amount: -89.99,
    type: 'debit',
    description: 'Grocery Shopping',
    category: 'Groceries',
    date: '2025-11-04T19:15:00.000Z',
    balance: -49.25,
    merchantName: 'Whole Foods Market',
    location: 'Oakland, CA'
  },
  {
    id: 'txn-004',
    accountId: 'acc-002',
    amount: 150,
    type: 'credit',
    description: 'Interest Payment',
    category: 'Interest',
    date: '2025-10-31T00:00:00.000Z',
    balance: 12890.32
  },
  {
    id: 'txn-005',
    accountId: 'acc-003',
    amount: -1205.45,
    type: 'debit',
    description: 'Statement Balance',
    category: 'Credit Card',
    date: '2025-11-02T00:00:00.000Z',
    balance: -1205.45
  }
];

export const doraMetrics = {
  period: 'Oct 2025',
  deploymentFrequency: 42,
  leadTimeForChangesHours: 18,
  meanTimeToRecoveryHours: 3,
  changeFailureRatePercent: 6
};

export const pullRequestMetrics = [
  {
    repository: 'bank-lite-frontend',
    merged: 18,
    open: 2,
    averageTimeToMergeHours: 26,
    reviewCoveragePercent: 92
  },
  {
    repository: 'bank-lite-server',
    merged: 11,
    open: 1,
    averageTimeToMergeHours: 21,
    reviewCoveragePercent: 88
  },
  {
    repository: 'infrastructure',
    merged: 9,
    open: 3,
    averageTimeToMergeHours: 31,
    reviewCoveragePercent: 84
  }
];
