import React, { useState } from 'react';
import { useTransactionStore } from '../../store/useTransactionStore';
import { Target, Save } from 'lucide-react';

const CATEGORIES = ['Food', 'Transport', 'Entertainment', 'Shopping', 'Bills', 'Health', 'Other'];

const BudgetManager = () => {
  const updateBudget = useTransactionStore((state) => state.updateBudget);
  const [budgetData, setBudgetData] = useState({
    category: 'Food',
    limit: '',
  });

  const handleSave = (e) => {
    e.preventDefault();
    if (!budgetData.limit) return;

    const newBudget = {
      category: budgetData.category,
      limit: parseFloat(budgetData.limit),
      month: new Date().getMonth() + 1,
      year: new Date().getFullYear()
    };

    updateBudget(newBudget);
    setBudgetData({ ...budgetData, limit: '' });
    alert(`Budget for ${budgetData.category} updated!`);
  };

  return (
    <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800">
      <div className="flex items-center gap-2 mb-4">
        <Target className="text-indigo-500" size={20} />
        <h2 className="text-lg font-bold text-gray-800 dark:text-gray-100">Set Monthly Budget</h2>
      </div>

      <form onSubmit={handleSave} className="space-y-4">
        <div>
          <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">Category</label>
          <select
            className="w-full bg-gray-50 dark:bg-gray-800 border-none rounded-lg p-2.5 text-sm focus:ring-2 focus:ring-indigo-500"
            value={budgetData.category}
            onChange={(e) => setBudgetData({ ...budgetData, category: e.target.value })}
          >
            {CATEGORIES.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">Limit ($)</label>
          <input
            type="number"
            placeholder="e.g. 500"
            className="w-full bg-gray-50 dark:bg-gray-800 border-none rounded-lg p-2.5 text-sm focus:ring-2 focus:ring-indigo-500"
            value={budgetData.limit}
            onChange={(e) => setBudgetData({ ...budgetData, limit: e.target.value })}
          />
        </div>

        <button
          type="submit"
          className="w-full py-2.5 bg-gray-800 dark:bg-indigo-600 hover:opacity-90 text-white rounded-xl font-medium transition-all flex items-center justify-center gap-2"
        >
          <Save size={18} />
          Save Budget
        </button>
      </form>
    </div>
  );
};

export default BudgetManager;