import React, { useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, Legend } from 'recharts';
import { useTransactionStore } from '../../store/useTransactionStore';

const BudgetComparison = () => {
  const transactions = useTransactionStore((state) => state.transactions);
  const budgets = useTransactionStore((state) => state.budgets);

  const chartData = useMemo(() => {
    // 1. Get current month and year
    const currentMonth = new Date().getMonth() + 1;
    const currentYear = new Date().getFullYear();

    // 2. Map through budgets to calculate actual spending per category
    return budgets.map(budget => {
      const actualSpending = transactions
        .filter(t => 
          t.category === budget.category && 
          t.type === 'expense' &&
          new Date(t.date).getMonth() + 1 === currentMonth
        )
        .reduce((sum, t) => sum + Number(t.amount), 0);

      return {
        category: budget.category,
        budget: budget.limit,
        actual: actualSpending,
        // Calculate if we are over budget
        isOver: actualSpending > budget.limit
      };
    });
  }, [transactions, budgets]);

  if (budgets.length === 0) {
    return (
      <div className="h-[300px] flex items-center justify-center bg-white dark:bg-gray-900 rounded-2xl border border-dashed border-gray-200 dark:border-gray-800">
        <p className="text-gray-400 text-sm">Set a budget to see comparison data</p>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800">
      <h3 className="text-lg font-bold mb-6 text-gray-800 dark:text-gray-100">Budget vs Actual</h3>
      <div className="h-[300px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
            <XAxis 
              dataKey="category" 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: '#9ca3af', fontSize: 12 }} 
            />
            <YAxis 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: '#9ca3af', fontSize: 12 }} 
            />
            <Tooltip 
              cursor={{ fill: 'transparent' }}
              contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
            />
            <Legend verticalAlign="top" align="right" iconType="circle" />
            
            {/* Budget Bar (Static Gray) */}
            <Bar dataKey="budget" name="Planned" fill="#e5e7eb" radius={[4, 4, 0, 0]} barSize={20} />
            
            {/* Actual Spending Bar (Dynamic Color) */}
            <Bar dataKey="actual" name="Actual" radius={[4, 4, 0, 0]} barSize={20}>
              {chartData.map((entry, index) => (
                <Cell 
                  key={`cell-${index}`} 
                  fill={entry.isOver ? '#ef4444' : '#6366f1'} 
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default BudgetComparison;