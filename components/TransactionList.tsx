import React from 'react';
import { Transaction, TransactionType } from '../types';
import { ArrowDownRight, ArrowUpRight, Trash2 } from 'lucide-react';

interface TransactionListProps {
  transactions: Transaction[];
  onDelete: (id: string) => void;
}

const TransactionList: React.FC<TransactionListProps> = ({ transactions, onDelete }) => {
  const sortedTransactions = [...transactions].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  if (transactions.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-8 text-center">
        <p className="text-slate-400">Nenhuma transação registrada ainda.</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
      <div className="p-4 border-b border-slate-100 bg-slate-50/50">
        <h3 className="font-semibold text-slate-700">Histórico Recente</h3>
      </div>
      <div className="divide-y divide-slate-100 max-h-[500px] overflow-y-auto">
        {sortedTransactions.map((transaction) => (
          <div key={transaction.id} className="p-4 hover:bg-slate-50 transition-colors flex items-center justify-between group">
            <div className="flex items-center gap-4">
              <div className={`p-2 rounded-full ${
                transaction.type === TransactionType.INCOME 
                  ? 'bg-emerald-100 text-emerald-600' 
                  : 'bg-rose-100 text-rose-600'
              }`}>
                {transaction.type === TransactionType.INCOME 
                  ? <ArrowUpRight className="w-5 h-5" /> 
                  : <ArrowDownRight className="w-5 h-5" />
                }
              </div>
              <div>
                <p className="font-medium text-slate-800">{transaction.description}</p>
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <span className="bg-slate-100 px-2 py-0.5 rounded text-slate-600 border border-slate-200">
                    {transaction.category}
                  </span>
                  <span>{new Date(transaction.date).toLocaleDateString('pt-BR')}</span>
                </div>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <span className={`font-semibold ${
                transaction.type === TransactionType.INCOME 
                  ? 'text-emerald-600' 
                  : 'text-rose-600'
              }`}>
                {transaction.type === TransactionType.INCOME ? '+' : '-'} 
                {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(transaction.amount)}
              </span>
              <button 
                onClick={() => onDelete(transaction.id)}
                className="p-2 text-slate-300 hover:text-rose-500 hover:bg-rose-50 rounded-lg transition-all opacity-0 group-hover:opacity-100"
                title="Excluir"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TransactionList;