import React, { useState } from 'react';
import { Sparkles, Send, Bot, Loader2 } from 'lucide-react';
import { getFinancialAdvice } from '../services/geminiService';
import { Transaction } from '../types';
import ReactMarkdown from 'react-markdown';

interface AIAdvisorProps {
  transactions: Transaction[];
}

const AIAdvisor: React.FC<AIAdvisorProps> = ({ transactions }) => {
  const [question, setQuestion] = useState('');
  const [response, setResponse] = useState('');
  const [loading, setLoading] = useState(false);

  const handleAsk = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!question.trim()) return;

    setLoading(true);
    setResponse(''); // Clear previous response

    try {
      const advice = await getFinancialAdvice(transactions, question);
      setResponse(advice);
    } catch (error) {
      setResponse("Desculpe, tive um problema ao processar sua solicitação.");
    } finally {
      setLoading(false);
    }
  };

  const suggestions = [
    "Como posso economizar mais?",
    "Analise minhas despesas com alimentação.",
    "Estou gastando muito em lazer?",
    "Qual minha projeção para o próximo mês?"
  ];

  return (
    <div className="bg-white rounded-xl border border-indigo-100 shadow-sm overflow-hidden flex flex-col h-[600px]">
      <div className="p-4 bg-indigo-50 border-b border-indigo-100 flex items-center gap-3">
        <div className="bg-indigo-600 p-2 rounded-lg">
          <Sparkles className="w-5 h-5 text-white" />
        </div>
        <div>
          <h3 className="font-semibold text-indigo-900">Gemini Advisor</h3>
          <p className="text-xs text-indigo-600">Seu consultor financeiro IA</p>
        </div>
      </div>

      <div className="flex-1 p-6 overflow-y-auto bg-slate-50/50">
        {transactions.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-slate-400 text-center">
            <Bot className="w-12 h-12 mb-2 opacity-50" />
            <p>Adicione transações para começar a receber conselhos.</p>
          </div>
        ) : !response && !loading ? (
          <div className="h-full flex flex-col items-center justify-center">
             <Bot className="w-16 h-16 text-indigo-200 mb-6" />
             <h4 className="text-lg font-medium text-slate-700 mb-4">Como posso ajudar hoje?</h4>
             <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full max-w-lg">
               {suggestions.map((s, i) => (
                 <button
                   key={i}
                   onClick={() => setQuestion(s)}
                   className="text-sm text-left p-3 rounded-lg bg-white border border-indigo-100 hover:border-indigo-300 hover:shadow-sm text-slate-600 hover:text-slate-800 transition-all"
                 >
                   {s}
                 </button>
               ))}
             </div>
          </div>
        ) : (
          <div className="space-y-6">
             {/* User Question Bubble (Visual only if response exists) */}
             {response && (
               <div className="flex justify-end">
                 <div className="bg-indigo-600 text-white rounded-2xl rounded-tr-none px-4 py-3 max-w-[80%] shadow-sm">
                   <p className="text-sm">{question}</p>
                 </div>
               </div>
             )}

             {/* AI Response */}
             {(response || loading) && (
               <div className="flex justify-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center flex-shrink-0 mt-1">
                    <Sparkles className="w-4 h-4 text-indigo-600" />
                  </div>
                  <div className="bg-white border border-slate-200 rounded-2xl rounded-tl-none px-5 py-4 max-w-[90%] shadow-sm prose prose-indigo prose-sm">
                     {loading ? (
                       <div className="flex items-center gap-2 text-slate-500">
                         <Loader2 className="w-4 h-4 animate-spin" />
                         <span>Analisando suas finanças...</span>
                       </div>
                     ) : (
                       <div className="text-slate-700">
                         <ReactMarkdown>{response}</ReactMarkdown>
                       </div>
                     )}
                  </div>
               </div>
             )}
          </div>
        )}
      </div>

      <div className="p-4 bg-white border-t border-slate-100">
        <form onSubmit={handleAsk} className="relative">
          <input
            type="text"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            disabled={loading || transactions.length === 0}
            placeholder={transactions.length === 0 ? "Adicione transações primeiro..." : "Pergunte sobre suas finanças..."}
            className="w-full pl-4 pr-12 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all disabled:opacity-50 disabled:cursor-not-allowed text-slate-900 placeholder-slate-400"
          />
          <button
            type="submit"
            disabled={loading || !question.trim()}
            className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:bg-slate-300 disabled:cursor-not-allowed transition-colors"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AIAdvisor;