import React from 'react';
import { create } from 'zustand';
import { temporal } from 'zundo';

export const useTransactionStore = create(
  temporal((set) => ({
    transactions: [],
    budgets: [],
    

      })),
      
    deleteTransaction: (id) => 
      set((state) => ({ 
        transactions: state.transactions.filter(t => t.id !== id) 
      })),

    setBudgets: (data) => set({ budgets: data }),
  }), {
    partialize: (state) => ({ transactions: state.transactions }),
  })
);