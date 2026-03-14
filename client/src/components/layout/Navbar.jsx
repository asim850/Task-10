import React, { useEffect } from 'react';
import { useTransactionStore } from '../../store/useTransactionStore';
import { Sun, Moon, LayoutDashboard } from 'lucide-react';

const Navbar = () => {
  const { darkMode, toggleDarkMode } = useTransactionStore();

  // Initialize the dark class on load based on saved preference
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  return (
    <nav className="bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="bg-indigo-600 p-2 rounded-xl">
              <LayoutDashboard className="text-white" size={20} />
            </div>
            <span className="font-bold text-xl tracking-tight text-gray-900 dark:text-white">
              Finance<span className="text-indigo-600">Manager</span>
            </span>
          </div>

          {/* Controls */}
          <div className="flex items-center gap-4">
            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-xl bg-gray-50 dark:bg-gray-800 text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 transition-all"
              aria-label="Toggle Dark Mode"
            >
              {darkMode ? <Sun size={20} className="text-yellow-400" /> : <Moon size={20} />}
            </button>
            
            <div className="hidden md:block text-right">
              <p className="text-sm font-bold text-gray-700 dark:text-gray-200">Light and Dark Mode</p>
            </div>
          </div>

        </div>
      </div>
    </nav>
  );
};

export default Navbar;