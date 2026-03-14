import './index.css';
import React, { useEffect } from 'react';
import Navbar from './components/layout/Navbar';
import StatsGrid from './components/dashboard/StatsGrid.jsx';
import TransactionForm from './components/dashboard/TransactionForm.jsx';
import TransactionList from './components/dashboard/TransactionList.jsx';
import BudgetManager from './components/dashboard/BudgetManager.jsx';
import SpendingTrend from './components/charts/SpendingTrend.jsx';
import CategoryPie from './components/charts/CategoryPie.jsx';
import BudgetComparison from './components/charts/BudgetComparison.jsx';
import { useTransactionStore } from './store/useTransactionStore';

function App() {
  // We only need to pull transactions and budgets to pass down to charts
  const transactions = useTransactionStore((state) => state.transactions);
  const budgets = useTransactionStore((state) => state.budgets);
  const initialize = useTransactionStore((state) => state.initialize);

  useEffect(() => {
    initialize();
  }, [initialize]);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-black text-gray-900 dark:text-gray-100 transition-colors">
      <Navbar />
      
      <main className="max-w-7xl mx-auto p-4 md:p-8 space-y-8">
        
        {/* 1. Top Level: Key Financial Metrics (Pulled from Store) */}
        <StatsGrid />

        {/* 2. Middle Level: Dashboard Controls & Visuals */}
        <div className="grid grid-cols-1 xl:grid-cols-4 gap-8">
          
          {/* Left Sidebar: Management Forms */}
          <div className="xl:col-span-1 space-y-6">
            <BudgetManager />
            <TransactionForm />
          </div>

          {/* Right Section: Analytics Charts */}
          <div className="xl:col-span-3 space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
               <SpendingTrend transactions={transactions} />
               <BudgetComparison budgets={budgets} transactions={transactions} />
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
               <CategoryPie transactions={transactions} />
            </div>
          </div>
        </div>

        {/* 3. Bottom Level: Detailed Records */}
        <div className="pt-4">
          <TransactionList />
        </div>
      </main>
    </div>
  );
}

export default App;