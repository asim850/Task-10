import React from 'react';
import { useTransactionStore } from '../../store/useTransactionStore';
import { Wallet, ArrowUpCircle, ArrowDownCircle, TrendingUp } from 'lucide-react';

const StatsGrid = () => {
  // Pull the calculation helper from our store
  const { totalIncome, totalExpenses, balance } = useTransactionStore((state) => state.getTotals());

  const stats = [
    {
      title: 'Total Balance',
      amount: `$${balance.toLocaleString(undefined, { minimumFractionDigits: 2 })}`,
      icon: <Wallet className="text-white" size={24} />,
      bgColor: 'bg-indigo-600',
      textColor: 'text-white',
      subText: 'Current available funds'
    },
    {
      title: 'Total Income',
      amount: `+$${totalIncome.toLocaleString(undefined, { minimumFractionDigits: 2 })}`,
      icon: <ArrowUpCircle className="text-green-500" size={24} />,
      bgColor: 'bg-white dark:bg-gray-900',
      textColor: 'text-green-500',
      subText: 'Total money received'
    },
    {
      title: 'Total Expenses',
      amount: `-$${totalExpenses.toLocaleString(undefined, { minimumFractionDigits: 2 })}`,
      icon: <ArrowDownCircle className="text-red-500" size={24} />,
      bgColor: 'bg-white dark:bg-gray-900',
      textColor: 'text-red-500',
      subText: 'Total money spent'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {stats.map((stat, index) => (
        <div 
          key={index} 
          className={`${stat.bgColor} p-6 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-800 flex flex-col justify-between h-40 transition-transform hover:scale-[1.02]`}
        >
          <div className="flex justify-between items-start">
            <div className={`p-3 rounded-2xl ${stat.bgColor === 'bg-indigo-600' ? 'bg-indigo-500/30' : 'bg-gray-50 dark:bg-gray-800'}`}>
              {stat.icon}
            </div>
          </div>
          
          <div>
            <p className={`${stat.bgColor === 'bg-indigo-600' ? 'text-indigo-100' : 'text-gray-600 dark:text-gray-400'} text-xs font-medium uppercase tracking-wider`}>
              {stat.title}
            </p>
            <h2 className={`text-3xl font-bold mt-1 ${stat.bgColor === 'bg-indigo-600' ? 'text-white' : 'text-gray-800 dark:text-gray-100'}`}>
              {stat.amount}
            </h2>
            <p className={`${stat.bgColor === 'bg-indigo-600' ? 'text-indigo-200' : 'text-gray-500 dark:text-gray-400'} text-xs mt-1`}>
              {stat.subText}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default StatsGrid;