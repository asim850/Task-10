import React from 'react';
import { create } from 'zustand';
import { temporal } from 'zundo';

export const useTransactionStore = create(
  temporal((set) => ({
    transactions: [],
    budgets: [],
    
    // Actions
    setTransactions: (data) => set({ transactions: data }),
    
    addTransaction: (transaction) => 
      set((state) => ({ 
        transactions: [transaction, ...state.transactions] 
      })),
      
    deleteTransaction: (id) => 
      set((state) => ({ 
        transactions: state.transactions.filter(t => t.id !== id) 
      })),

    setBudgets: (data) => set({ budgets: data }),
  }), {
    // Only track transactions for undo/redo to save memory
    partialize: (state) => ({ transactions: state.transactions }),
  })
);