import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { v4 as uuidv4 } from 'uuid';
import { insertTransaction, getTransactions, deleteTransaction, upsertBudget, getBudgets } from './db.js';

// Load environment variables early
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// --- TRANSACTION ROUTES ---

// 1. Get all transactions (with category/date filtering)
app.get('/api/transactions', async (req, res) => {
  const { category, startDate, endDate } = req.query;
  try {
    const transactions = getTransactions.all(
      category || null,
      category || null,
      startDate || null,
      startDate || null,
      endDate || null,
      endDate || null
    );
    res.json(transactions);
  } catch (error) {
    console.error("Fetch Error:", error);
    res.status(500).json({ error: error.message });
  }
});

// 2. Add transaction
app.post('/api/transactions', async (req, res) => {
  const { amount, category, description, date, type } = req.body;
  
  try {
    const id = uuidv4();
    const transactionDate = date ? new Date(date) : new Date();
    const finalCategory = type === 'income' ? null : category;
    insertTransaction.run(
      id,
      parseFloat(amount),
      finalCategory,
      description,
      transactionDate.toISOString(),
      type
    );
    res.status(201).json({
      id,
      amount: parseFloat(amount),
      category: finalCategory,
      description,
      date: transactionDate,
      type
    });
  } catch (error) {
    console.error("Database Error:", error);
    res.status(400).json({ error: "Invalid data provided", details: error.message });
  }
});

// 3. Delete transaction
app.delete('/api/transactions/:id', async (req, res) => {
  try {
    const result = deleteTransaction.run(req.params.id);
    if (result.changes === 0) {
      return res.status(404).json({ error: "Transaction not found" });
    }
    res.status(204).send();
  } catch (error) {
    res.status(404).json({ error: "Transaction not found" });
  }
});

// --- BUDGET ROUTES ---

// 1. Set/Update a budget
app.post('/api/budgets', async (req, res) => {
  const { category, limit, month, year } = req.body;
  try {
    const id = uuidv4();
    upsertBudget.run(
      id,
      category,
      parseFloat(limit),
      month,
      year
    );
    res.json({
      id,
      category,
      limit: parseFloat(limit),
      month,
      year
    });
  } catch (error) {
    res.status(400).json({ error: "Error updating budget" });
  }
});

// 2. Get all budgets
app.get('/api/budgets', async (req, res) => {
  try {
    const budgets = getBudgets.all();
    res.json(budgets);
  } catch (error) {
    res.status(500).json({ error: "Could not fetch budgets" });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});