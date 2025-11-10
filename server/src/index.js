import express from 'express';
import cors from 'cors';
import { accounts, transactions, doraMetrics, pullRequestMetrics } from './data.js';

const app = express();
const PORT = process.env.PORT || 4300;

app.use(cors({ origin: '*', methods: ['GET'] }));
app.use(express.json());

const buildResponse = (data, message) => ({ success: true, data, message });
const buildError = (message, status = 500) => ({ success: false, error: message, status });

app.get('/api/health', (req, res) => {
  res.json(buildResponse({ status: 'ok', timestamp: new Date().toISOString() }));
});

app.get('/api/accounts', (req, res) => {
  res.json(buildResponse(accounts));
});

app.get('/api/accounts/:id', (req, res) => {
  const account = accounts.find((acc) => acc.id === req.params.id);
  if (!account) {
    return res.status(404).json(buildError(`Account ${req.params.id} not found`, 404));
  }

  res.json(buildResponse(account));
});

app.get('/api/accounts/:id/transactions', (req, res) => {
  const account = accounts.find((acc) => acc.id === req.params.id);
  if (!account) {
    return res.status(404).json(buildError(`Account ${req.params.id} not found`, 404));
  }

  const limit = Number.parseInt(req.query.limit ?? '10', 10);
  const accountTransactions = transactions
    .filter((txn) => txn.accountId === req.params.id)
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, Number.isNaN(limit) ? 10 : limit);

  res.json(buildResponse(accountTransactions));
});

app.get('/api/transactions', (req, res) => {
  const { accountId, limit } = req.query;
  let results = transactions;

  if (accountId) {
    results = results.filter((txn) => txn.accountId === accountId);
  }

  if (limit) {
    const parsedLimit = Number.parseInt(limit, 10);
    if (!Number.isNaN(parsedLimit)) {
      results = results.slice(0, parsedLimit);
    }
  }

  res.json(buildResponse(results));
});

app.get('/metrics/dora', (req, res) => {
  res.json(buildResponse(doraMetrics));
});

app.get('/metrics/prs', (req, res) => {
  res.json(buildResponse(pullRequestMetrics));
});

app.use((req, res) => {
  res.status(404).json(buildError('Route not found', 404));
});

app.listen(PORT, () => {
  console.log(`Bank Lite API running on port ${PORT}`);
});
