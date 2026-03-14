import React, { useState } from 'react';
import { useTransactionStore } from '../../store/useTransactionStore';
import { PlusCircle } from 'lucide-react';

const CATEGORIES = ['Food', 'Transport', 'Entertainment', 'Shopping', 'Bills', 'Health', 'Other'];

const TransactionForm = () => {
  const addTransaction = useTransactionStore((state) => state.addTransaction);
  const [formData, setFormData] = useState({
    amount: '',
    category: 'Food',
    description: '',
    type: 'expense',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.amount) return;

    const newTransaction = {
      id: crypto.randomUUID(), // Generates a local ID
      amount: parseFloat(formData.amount),
      ...(formData.type !== 'income' && { category: formData.category }),
      description: formData.description,
      type: formData.type,
      date: new Date().toISOString(),
    };

    addTransaction(newTransaction);
    
    // Reset inputs
    setFormData({ ...formData, amount: '', description: '' });
  };

  return (
    <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800">
      <h2 className="text-lg font-bold mb-4 text-gray-800 dark:text-gray-100">New Transaction</h2>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Toggle Type */}
        <div className="flex bg-gray-100 dark:bg-gray-800 p-1 rounded-lg">
          <button
            type="button"
            onClick={() => setFormData({ ...formData, type: 'expense' })}
            className={`flex-1 py-1.5 text-sm font-medium rounded-md transition-all ${
              formData.type === 'expense' ? 'bg-white dark:bg-gray-700 shadow-sm text-red-500' : 'text-gray-500'
            }`}
          >
            Expense
          </button>
          <button
            type="button"
            onClick={() => setFormData({ ...formData, type: 'income' })}
            className={`flex-1 py-1.5 text-sm font-medium rounded-md transition-all ${
              formData.type === 'income' ? 'bg-white dark:bg-gray-700 shadow-sm text-green-500' : 'text-gray-500'
            }`}
          >
            Income
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">Amount ($)</label>
            <input
              type="number"
              required
              placeholder="0.00"
              className="w-full bg-gray-50 dark:bg-gray-800 rounded-lg p-2.5 text-sm focus:ring-2 focus:ring-indigo-500"
              value={formData.amount}
              onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
            />
          </div>

          {formData.type !== 'income' && (
            <div>
              <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">Category</label>
              <select
                className="w-full bg-gray-50 dark:bg-gray-800 rounded-lg p-2.5 text-sm focus:ring-2 focus:ring-indigo-500"
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              >
                {CATEGORIES.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>
          )}
        </div>

        <div>
          <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">Description</label>
          <input
            type="text"
            placeholder="e.g. Weekly Groceries"
            className="w-full bg-gray-50 dark:bg-gray-800 rounded-lg p-2.5 text-sm focus:ring-2 focus:ring-indigo-500"
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          />
        </div>

        <button
          type="submit"
          className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold flex items-center justify-center gap-2"
        >
          <PlusCircle size={20} />
          Add {formData.type === 'expense' ? 'Expense' : 'Income'}
        </button>
      </form>
    </div>
  );
};

export default TransactionForm;