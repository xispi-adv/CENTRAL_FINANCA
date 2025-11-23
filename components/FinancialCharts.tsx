import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip as RechartsTooltip, Legend, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';
import { Transaction, TransactionType, Category } from '../types';

interface FinancialChartsProps {
  transactions: Transaction[];
}

const COLORS = ['#6366f1', '#ec4899', '#10b981', '#f59e0b', '#8b5cf6', '#3b82f6', '#ef4444', '#14b8a6', '#64748b'];

const FinancialCharts: React.FC<FinancialChartsProps> = ({ transactions }) => {
  // Process data for Pie Chart (Expenses by Category)
  const expenseTransactions = transactions.filter(t => t.type === TransactionType.EXPENSE);
  const expensesByCategory = expenseTransactions.reduce((acc, curr) => {
    acc[curr.category] = (acc[curr.category] || 0) + curr.amount;
    return acc;
  }, {} as Record<string, number>);

  const pieData = Object.entries(expensesByCategory).map(([name, value]) => ({ name, value }));

  // Process data for Bar Chart (Last 6 months simplified or just transactions grouped)
  // For simplicity, let's group by Transaction Type
  const totalIncome = transactions.filter(t => t.type === TransactionType.INCOME).reduce((sum, t) => sum + t.amount, 0);
  const totalExpense = transactions.filter(t => t.type === TransactionType.EXPENSE).reduce((sum, t) => sum + t.amount, 0);
  
  const barData = [
    { name: 'Receitas', value: totalIncome },
    { name: 'Despesas', value: totalExpense },
  ];

  if (transactions.length === 0) {
    return (
      <div className="bg-white p-12 rounded-xl border border-slate-100 text-center text-slate-400">
        Adicione transações para ver os gráficos.
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
      {/* Pie Chart */}
      <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm flex flex-col items-center">
        <h3 className="text-lg font-semibold text-slate-800 mb-4 w-full text-left">Despesas por Categoria</h3>
        <div className="w-full h-64">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <RechartsTooltip 
                formatter={(value: number) => `R$ ${value.toFixed(2)}`}
                contentStyle={{ backgroundColor: '#ffffff', borderRadius: '0.75rem', border: '1px solid #e2e8f0', color: '#1e293b' }}
                itemStyle={{ color: '#1e293b' }}
              />
              <Legend wrapperStyle={{ color: '#475569' }} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Bar Chart */}
      <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm flex flex-col items-center">
        <h3 className="text-lg font-semibold text-slate-800 mb-4 w-full text-left">Balanço Geral</h3>
        <div className="w-full h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={barData} layout="vertical" margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
               <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#e2e8f0" />
              <XAxis type="number" hide />
              <YAxis dataKey="name" type="category" width={80} tick={{fontSize: 14, fill: '#475569'}} />
              <RechartsTooltip 
                formatter={(value: number) => `R$ ${value.toFixed(2)}`} 
                cursor={{fill: 'transparent'}}
                contentStyle={{ backgroundColor: '#ffffff', borderRadius: '0.75rem', border: '1px solid #e2e8f0', color: '#1e293b' }}
                itemStyle={{ color: '#1e293b' }}
              />
              <Bar dataKey="value" radius={[0, 4, 4, 0]}>
                 {barData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={index === 0 ? '#10b981' : '#ef4444'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default FinancialCharts;