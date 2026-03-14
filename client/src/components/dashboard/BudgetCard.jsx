import React from 'react';
// client/src/components/dashboard/BudgetCard.jsx
const BudgetCard = ({ category, spent, limit }) => {
  const percentage = Math.min((spent / limit) * 100, 100);
  
  // Dynamic color logic (Feature 3.2)
  const getProgressColor = () => {
    if (percentage >= 90) return 'bg-red-500';
    if (percentage >= 75) return 'bg-amber-500';
    return 'bg-indigo-500';
  };

  return (
    <div className="p-4 bg-white dark:bg-gray-900 rounded-lg border border-gray-100 dark:border-gray-800">
      <div className="flex justify-between mb-2">
        <span className="font-medium capitalize text-gray-700 dark:text-gray-300">{category}</span>
        <span className="text-sm text-gray-500">${spent} / ${limit}</span>
      </div>
      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5">
        <div 
          className={`h-2.5 rounded-full transition-all duration-500 ${getProgressColor()}`} 
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
      {percentage >= 90 && (
        <p className="text-[10px] text-red-500 mt-1 font-bold animate-pulse">Critical: Near Limit!</p>
      )}
    </div>
  );
};