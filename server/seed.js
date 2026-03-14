import { v4 as uuidv4 } from 'uuid';
import { insertTransaction, upsertBudget } from './db.js';

function main() {
  // Clear existing data
  // Note: Since we're using SQLite, we can delete all rows
  // But for simplicity, we'll just insert new data assuming it's empty

  const transactions = [
    { description: 'Freelance Project', amount: 2500, category: null, type: 'income', date: new Date() },
    { description: 'Monthly Rent', amount: 1200, category: 'Housing', type: 'expense', date: new Date() },
    { description: 'Grocery Store', amount: 150, category: 'Food', type: 'expense', date: new Date() },
    { description: 'Gas Station', amount: 60, category: 'Transport', type: 'expense', date: new Date() },
    { description: 'Netflix', amount: 15, category: 'Entertainment', type: 'expense', date: new Date() },
  ];

  transactions.forEach(tx => {
    insertTransaction.run(
      uuidv4(),
      tx.amount,
      tx.category,
      tx.description,
      tx.date.toISOString(),
      tx.type
    );
  });

  const budgets = [
    { category: 'Food', limit: 400, month: new Date().getMonth() + 1, year: new Date().getFullYear() },
    { category: 'Housing', limit: 1200, month: new Date().getMonth() + 1, year: new Date().getFullYear() },
    { category: 'Transport', limit: 200, month: new Date().getMonth() + 1, year: new Date().getFullYear() },
  ];

  budgets.forEach(budget => {
    upsertBudget.run(
      uuidv4(),
      budget.category,
      budget.limit,
      budget.month,
      budget.year
    );
  });

  console.log('✅ Database seeded successfully!');
}

main();