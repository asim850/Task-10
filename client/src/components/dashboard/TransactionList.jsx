import React from 'react';
import { useTransactionStore } from '../../store/useTransactionStore';
import { Trash2, Download } from 'lucide-react';

const TransactionList = () => {
  const transactions = useTransactionStore((state) => state.transactions);
  const deleteTransaction = useTransactionStore((state) => state.deleteTransaction);

  const exportToCSV = () => {
    if (transactions.length === 0) return;

    // 1. Define CSV headers
    const headers = ['Date', 'Category', 'Description', 'Type', 'Amount'];
    
    // 2. Format the rows
    const rows = transactions.map(t => [
      new Date(t.date).toLocaleDateString(),
      t.category,
      t.description || 'No description',
      t.type,
      t.amount
    ]);

    // 3. Combine into a single string
    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.join(','))
    ].join('\n');

    // 4. Create a download link and click it programmatically
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `finances_${new Date().toLocaleDateString()}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (transactions.length === 0) {
    return (
      <div className="bg-white dark:bg-gray-900 p-12 rounded-2xl text-center border border-dashed border-gray-200 dark:border-gray-800">
        <p className="text-gray-500">No transactions recorded yet.</p>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 overflow-hidden">
      <div className="p-4 border-b border-gray-100 dark:border-gray-800 flex justify-between items-center">
        <h3 className="font-bold text-gray-800 dark:text-gray-100">Recent Transactions</h3>
        <button 
          onClick={exportToCSV}
          className="flex items-center gap-2 px-3 py-1.5 bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400 text-sm font-medium rounded-lg hover:bg-indigo-100 dark:hover:bg-indigo-900/40 transition-colors"
        >
          <Download size={16} />
          Export CSV
        </button>
      </div>

      <div className="divide-y divide-gray-50 dark:divide-gray-800">
        {transactions.map((t) => (
          <div key={t.id} className="p-4 flex items-center justify-between hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
            <div className="flex items-center gap-4">
              <div className={`p-2 rounded-lg ${t.type === 'income' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
                <span className="font-bold text-xs uppercase">{t.category ? t.category.substring(0, 3) : (t.type === 'income' ? 'INC' : 'EXP')}</span>
              </div>
              <div>
                <p className="font-medium text-gray-800 dark:text-gray-100">{t.description || (t.category || (t.type === 'income' ? 'Income' : 'Expense'))}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">{new Date(t.date).toLocaleDateString()}</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <span className={`font-bold ${t.type === 'income' ? 'text-green-500' : 'text-red-500'}`}>
                {t.type === 'income' ? '+' : '-'}${Number(t.amount).toFixed(2)}
              </span>
              <button 
                onClick={() => { if(window.confirm('Delete this record?')) deleteTransaction(t.id) }}
                className="p-2 text-gray-400 dark:text-gray-300 hover:text-red-500 transition-colors"
              >
                <Trash2 size={18} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TransactionList;