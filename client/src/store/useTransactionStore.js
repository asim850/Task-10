import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const API_BASE = 'http://localhost:5000/api';

export const useTransactionStore = create(
  persist(
    (set, get) => ({
      transactions: [],
      budgets: [],

      // Fetch transactions from server
      fetchTransactions: async () => {
        try {
          const response = await fetch(`${API_BASE}/transactions`);
          if (response.ok) {
            const transactions = await response.json();
            set({ transactions });
          }
        } catch (error) {
          console.error('Failed to fetch transactions:', error);
        }
      },

      // Fetch budgets from server
      fetchBudgets: async () => {
        try {
          const response = await fetch(`${API_BASE}/budgets`);
          if (response.ok) {
            const budgets = await response.json();
            set({ budgets });
          }
        } catch (error) {
          console.error('Failed to fetch budgets:', error);
        }
      },

      // --- TRANSACTION ACTIONS ---
      addTransaction: async (transaction) => {
        try {
          const response = await fetch(`${API_BASE}/transactions`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(transaction),
          });
          if (response.ok) {
            const newTransaction = await response.json();
            set((state) => ({ 
              transactions: [newTransaction, ...state.transactions] 
            }));
          }
        } catch (error) {
          console.error('Failed to add transaction:', error);
          // Fallback to local state
          set((state) => ({ 
            transactions: [transaction, ...state.transactions] 
          }));
        }
      },
        darkMode: false,
toggleDarkMode: () => set((state) => {
  const newMode = !state.darkMode;
  // Apply the class to the <html> tag so Tailwind can see it
  if (newMode) {
    document.documentElement.classList.add('dark');
  } else {
    document.documentElement.classList.remove('dark');
  }
  return { darkMode: newMode };
}),
      deleteTransaction: async (id) => {
        try {
          const response = await fetch(`${API_BASE}/transactions/${id}`, {
            method: 'DELETE',
          });
          if (response.ok) {
            set((state) => ({ 
              transactions: state.transactions.filter((t) => t.id !== id) 
            }));
          }
        } catch (error) {
          console.error('Failed to delete transaction:', error);
          // Fallback to local state
          set((state) => ({ 
            transactions: state.transactions.filter((t) => t.id !== id) 
          }));
        }
      },

      // --- BUDGET ACTIONS ---
      updateBudget: async (newBudget) => {
        try {
          const response = await fetch(`${API_BASE}/budgets`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(newBudget),
          });
          if (response.ok) {
            const budget = await response.json();
            set((state) => {
              const exists = state.budgets.find(b => b.category === budget.category);
              if (exists) {
                return {
                  budgets: state.budgets.map(b => 
                    b.category === budget.category ? budget : b
                  )
                };
              }
              return { budgets: [...state.budgets, budget] };
            });
          }
        } catch (error) {
          console.error('Failed to update budget:', error);
          // Fallback to local state
          set((state) => {
            const exists = state.budgets.find(b => b.category === newBudget.category);
            if (exists) {
              return {
                budgets: state.budgets.map(b => 
                  b.category === newBudget.category ? { ...b, ...newBudget } : b
                )
              };
            }
            return { budgets: [...state.budgets, newBudget] };
          });
        }
      },

      // Initialize data from server
      initialize: async () => {
        await get().fetchTransactions();
        await get().fetchBudgets();
      },

      // --- CALCULATIONS FOR DASHBOARD ---
      getTotals: () => {
        const { transactions } = get();
        const income = transactions
          .filter(t => t.type === 'income')
          .reduce((acc, t) => acc + Number(t.amount), 0);
        const expenses = transactions
          .filter(t => t.type === 'expense')
          .reduce((acc, t) => acc + Number(t.amount), 0);
        
        return {
          totalIncome: income,
          totalExpenses: expenses,
          balance: income - expenses,
        };
      },
    }),
    {
      name: 'finance-app-storage',
    }
  )
);