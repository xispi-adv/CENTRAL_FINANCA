import React from 'react';
import { TrendingUp, TrendingDown, Wallet } from 'lucide-react';
import { SummaryStats } from '../types';

interface SummaryCardsProps {
  stats: SummaryStats;
}

const SummaryCards: React.FC<SummaryCardsProps> = ({ stats }) => {
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      {/* Balance Card */}
      <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl p-6 text-white shadow-lg">
        <div className="flex justify-between items-start">
          <div>
            <p className="text-indigo-100 text-sm font-medium mb-1">Saldo Total</p>
            <h2 className="text-3xl font-bold">{formatCurrency(stats.balance)}</h2>
          </div>
          <div className="bg-white/20 p-2 rounded-lg">
            <Wallet className="w-6 h-6 text-white" />
          </div>
        </div>
        <div className="mt-4 text-xs text-indigo-100 bg-white/10 inline-block px-2 py-1 rounded">
          Atualizado agora
        </div>
      </div>

      {/* Income Card */}
      <div className="bg-white rounded-xl p-6 border border-slate-100 shadow-sm">
        <div className="flex justify-between items-start">
          <div>
            <p className="text-slate-500 text-sm font-medium mb-1">Receitas</p>
            <h2 className="text-2xl font-bold text-emerald-600">{formatCurrency(stats.totalIncome)}</h2>
          </div>
          <div className="bg-emerald-50 p-2 rounded-lg">
            <TrendingUp className="w-6 h-6 text-emerald-600" />
          </div>
        </div>
      </div>

      {/* Expense Card */}
      <div className="bg-white rounded-xl p-6 border border-slate-100 shadow-sm">
        <div className="flex justify-between items-start">
          <div>
            <p className="text-slate-500 text-sm font-medium mb-1">Despesas</p>
            <h2 className="text-2xl font-bold text-rose-600">{formatCurrency(stats.totalExpense)}</h2>
          </div>
          <div className="bg-rose-50 p-2 rounded-lg">
            <TrendingDown className="w-6 h-6 text-rose-600" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default SummaryCards;