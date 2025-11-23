import React, { useState, useEffect, useMemo } from 'react';
import { LayoutDashboard, ReceiptText, Sparkles, Menu, X, Wallet } from 'lucide-react';
import { Transaction, TransactionType, SummaryStats } from './types';
import SummaryCards from './components/SummaryCards';
import TransactionForm from './components/TransactionForm';
import FinancialCharts from './components/FinancialCharts';
import TransactionList from './components/TransactionList';
import AIAdvisor from './components/AIAdvisor';

// Custom Hook for LocalStorage
function useLocalStorage<T>(key: string, initialValue: T) {
  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error(error);
      return initialValue;
    }
  });

  const setValue = (value: T | ((val: T) => T)) => {
    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      window.localStorage.setItem(key, JSON.stringify(valueToStore));
    } catch (error) {
      console.error(error);
    }
  };

  return [storedValue, setValue] as const;
}

const App: React.FC = () => {
  const [transactions, setTransactions] = useLocalStorage<Transaction[]>('orcamente_transactions', []);
  const [activeTab, setActiveTab] = useState<'dashboard' | 'transactions' | 'ai'>('dashboard');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Derived State for Stats
  const stats: SummaryStats = useMemo(() => {
    const totalIncome = transactions
      .filter(t => t.type === TransactionType.INCOME)
      .reduce((acc, curr) => acc + curr.amount, 0);
    
    const totalExpense = transactions
      .filter(t => t.type === TransactionType.EXPENSE)
      .reduce((acc, curr) => acc + curr.amount, 0);

    return {
      totalIncome,
      totalExpense,
      balance: totalIncome - totalExpense
    };
  }, [transactions]);

  const addTransaction = (newTx: Omit<Transaction, 'id'>) => {
    const transaction: Transaction = {
      ...newTx,
      id: crypto.randomUUID(),
    };
    setTransactions(prev => [transaction, ...prev]);
  };

  const deleteTransaction = (id: string) => {
    setTransactions(prev => prev.filter(t => t.id !== id));
  };

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'transactions', label: 'Lançamentos', icon: ReceiptText },
    { id: 'ai', label: 'Consultor IA', icon: Sparkles },
  ] as const;

  return (
    <div className="h-screen bg-slate-50 flex flex-col md:flex-row font-sans overflow-hidden">
      
      {/* Sidebar / Mobile Header */}
      <aside className={`
        fixed md:relative top-0 left-0 z-50 h-full w-64 bg-slate-900 text-white transition-transform duration-300 ease-in-out flex-shrink-0
        ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
      `}>
        <div className="p-6 flex items-center justify-between border-b border-slate-700">
          <div className="flex items-center gap-3">
            <div className="bg-indigo-500 p-2 rounded-lg">
              <Wallet className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight">OrçaMente</span>
          </div>
          <button 
            onClick={() => setIsMobileMenuOpen(false)}
            className="md:hidden text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <nav className="p-4 space-y-2 mt-4">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveTab(item.id);
                setIsMobileMenuOpen(false);
              }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                activeTab === item.id 
                  ? 'bg-indigo-600 text-white shadow-md' 
                  : 'text-slate-400 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <item.icon className="w-5 h-5" />
              <span className="font-medium">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="absolute bottom-0 w-full p-6 border-t border-slate-800">
           <p className="text-xs text-slate-500 text-center">
             &copy; 2024 OrçaMente <br/> Powered by Gemini
           </p>
        </div>
      </aside>

      {/* Mobile Toggle Button (Visible only on small screens) */}
      <div className="md:hidden fixed top-0 w-full bg-slate-900 z-30 px-4 py-3 flex justify-between items-center shadow-md">
        <div className="flex items-center gap-2">
           <Wallet className="w-5 h-5 text-indigo-400" />
           <span className="text-lg font-bold text-white">OrçaMente</span>
        </div>
        <button 
          onClick={() => setIsMobileMenuOpen(true)}
          className="text-white p-2 rounded-md hover:bg-slate-800"
        >
          <Menu />
        </button>
      </div>

      {/* Overlay for mobile */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto bg-slate-50 p-4 md:p-8 pt-20 md:pt-8 w-full scroll-smooth">
        <div className="max-w-6xl mx-auto">
          
          <header className="mb-8">
            <h1 className="text-2xl md:text-3xl font-bold text-slate-800">
              {activeTab === 'dashboard' && 'Visão Geral'}
              {activeTab === 'transactions' && 'Gerenciar Transações'}
              {activeTab === 'ai' && 'Consultoria Inteligente'}
            </h1>
            <p className="text-slate-500 mt-1">
              {activeTab === 'dashboard' && 'Acompanhe a saúde das suas finanças.'}
              {activeTab === 'transactions' && 'Adicione suas receitas e despesas.'}
              {activeTab === 'ai' && 'Receba dicas personalizadas da nossa IA.'}
            </p>
          </header>

          {activeTab === 'dashboard' && (
            <div className="space-y-6 animate-in fade-in duration-500">
              <SummaryCards stats={stats} />
              <FinancialCharts transactions={transactions} />
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                 <div className="lg:col-span-2">
                    <TransactionList transactions={transactions.slice(0, 5)} onDelete={deleteTransaction} />
                 </div>
                 <div className="bg-indigo-900 rounded-xl p-6 text-white flex flex-col justify-between overflow-hidden relative">
                    <div className="relative z-10">
                      <Sparkles className="w-8 h-8 text-indigo-400 mb-4" />
                      <h3 className="text-xl font-bold mb-2">Dica Rápida</h3>
                      <p className="text-indigo-200 text-sm mb-6">
                        Use nossa IA para analisar padrões nos seus gastos e descobrir onde economizar.
                      </p>
                      <button 
                        onClick={() => setActiveTab('ai')}
                        className="bg-white text-indigo-900 px-4 py-2 rounded-lg font-semibold text-sm hover:bg-indigo-50 transition-colors"
                      >
                        Consultar Agora
                      </button>
                    </div>
                    {/* Decorative bg elements */}
                    <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-800 rounded-full blur-2xl -mr-10 -mt-10 opacity-50"></div>
                    <div className="absolute bottom-0 left-0 w-24 h-24 bg-purple-900 rounded-full blur-xl -ml-5 -mb-5 opacity-50"></div>
                 </div>
              </div>
            </div>
          )}

          {activeTab === 'transactions' && (
            <div className="space-y-6 animate-in fade-in duration-500">
              <TransactionForm onAddTransaction={addTransaction} />
              <TransactionList transactions={transactions} onDelete={deleteTransaction} />
            </div>
          )}

          {activeTab === 'ai' && (
            <div className="max-w-4xl mx-auto animate-in fade-in duration-500">
              <AIAdvisor transactions={transactions} />
            </div>
          )}

        </div>
      </main>
    </div>
  );
};

export default App;