import React from 'react';
import { CheckCircle2, XCircle, Sparkles } from 'lucide-react';
import { DiceRoll } from '../types';

interface HistoryTableProps {
  history: DiceRoll[];
}

export const HistoryTable: React.FC<HistoryTableProps> = ({ history }) => {
  if (history.length === 0) return null;

  return (
    <div className="bg-[#252836] rounded-2xl border border-slate-800 overflow-hidden text-xs">
      <div className="bg-slate-800 p-2 text-center text-[10px] font-black text-slate-300 uppercase tracking-widest border-b border-slate-700">
        Papan Riwayat & Evaluasi AI
      </div>
      <div className="overflow-x-auto max-h-[500px] overflow-y-auto">
        <table className="w-full text-center">
          <thead className="bg-[#1a1c23] text-[9px] font-bold text-slate-400 uppercase sticky top-0">
            <tr>
              <th className="p-2 border-b border-r border-slate-700/50">NO</th>
              <th className="p-2 border-b border-r border-slate-700/50">DADU</th>
              <th className="p-2 border-b border-r border-slate-700/50">POIN</th>
              <th className="p-2 border-b border-r border-slate-700/50">B/S</th>
              <th className="p-2 border-b border-r border-slate-700/50">O/E</th>
              <th className="p-2 border-b border-r border-slate-700/50">CEK AI</th>
              <th className="p-2 border-b border-slate-700/50">HASIL</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-700/50 font-medium">
            {history.map((row) => (
              <tr
                key={row.id}
                className={`hover:bg-slate-800/50 ${row.isLeopard ? 'bg-amber-500/5' : ''}`}
              >
                <td className="p-2 border-r border-slate-700/50 text-slate-500">{row.num}</td>
                <td className="p-2 border-r border-slate-700/50 tracking-widest text-slate-300 relative">
                  {row.dice.join('')}
                  {row.isLeopard && (
                    <Sparkles size={10} className="absolute top-1 right-1 text-amber-400" />
                  )}
                </td>
                <td className="p-2 border-r border-slate-700/50 text-white font-bold">{row.total}</td>
                <td className="p-2 border-r border-slate-700/50 font-black">
                  <span className={row.isBig ? 'text-rose-400' : 'text-blue-400'}>
                    {row.isBig ? 'Big' : 'Small'}
                  </span>
                </td>
                <td className="p-2 border-r border-slate-700/50">
                  <span className={row.isOdd ? 'text-purple-400' : 'text-emerald-400'}>
                    {row.isOdd ? 'Odd' : 'Even'}
                  </span>
                </td>
                <td className="p-2 border-r border-slate-700/50">
                  {row.prediction ? (
                    row.isCorrectSize ? (
                      <CheckCircle2 size={16} className="mx-auto text-emerald-500" />
                    ) : (
                      <XCircle size={16} className="mx-auto text-rose-500 opacity-80" />
                    )
                  ) : (
                    <span className="text-slate-600">-</span>
                  )}
                </td>
                <td className="p-2">
                  {row.result !== undefined && (
                    <span
                      className={`text-[10px] font-black ${
                        row.result > 0 ? 'text-emerald-400' : row.result < 0 ? 'text-rose-400' : 'text-slate-400'
                      }`}
                    >
                      {row.result > 0 ? '+' : ''}{row.result.toLocaleString('id-ID')}
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
